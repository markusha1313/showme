from flask import Flask, render_template, request, jsonify
import requests
import os
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

# TMDB API настройки
TMDB_API_KEY = os.getenv('TMDB_API_KEY', 'your_tmdb_api_key_here')
TMDB_BASE_URL = "https://api.themoviedb.org/3"
TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500"

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/search', methods=['POST'])
def movie_search():
    try:
        query = request.json.get('query', '').strip()
        print(f"Search query received: '{query}'")
        
        if not query:
            return jsonify({"success": False, "error": "Empty query"})
        
        # Умный поиск фильмов по описанию
        movies = smart_movie_search(query)
        
        if movies:
            return jsonify({
                "success": True, 
                "results": movies,
                "total_results": len(movies)
            })
        else:
            return jsonify({
                "success": False, 
                "error": "No results found"
            })
            
    except Exception as e:
        print(f"Search error: {str(e)}")
        return jsonify({"success": False, "error": str(e)})

@app.route('/api/popular', methods=['GET'])
def popular_movies():
    try:
        # Получаем популярные фильмы с TMDB
        popular_url = f"{TMDB_BASE_URL}/movie/popular"
        params = {
            'api_key': TMDB_API_KEY,
            'language': 'en-US',
            'page': 1,
            'region': 'US'
        }
        
        response = requests.get(popular_url, params=params)
        data = response.json()
        
        if response.status_code == 200 and data.get('results'):
            movies = []
            for movie in data['results'][:12]:
                processed_movie = process_tmdb_movie(movie, "Currently popular")
                movies.append(processed_movie)
            
            return jsonify({
                "success": True, 
                "results": movies,
                "total_results": len(movies)
            })
        else:
            return jsonify({
                "success": False, 
                "error": "Could not fetch popular movies"
            })
            
    except Exception as e:
        print(f"Popular movies error: {str(e)}")
        return jsonify({"success": False, "error": str(e)})

def smart_movie_search(query):
    """Умный поиск фильмов по описанию"""
    movies = []
    
    # Стратегия 1: Прямой поиск по запросу (поддерживает любой язык)
    search_results = search_movies_direct(query)
    movies.extend(search_results)
    
    # Стратегия 2: Поиск по ключевым словам
    keyword_results = search_by_keywords(query)
    movies.extend(keyword_results)
    
    # Стратегия 3: Поиск по жанрам
    genre_results = search_by_genres(query)
    movies.extend(genre_results)
    
    # Убираем дубликаты и сортируем по рейтингу
    unique_movies = remove_duplicates(movies)
    unique_movies.sort(key=lambda x: x.get('rating', 0), reverse=True)
    
    return unique_movies[:12]

def search_movies_direct(query):
    """Прямой поиск фильмов (поддерживает любой язык)"""
    movies = []
    
    search_url = f"{TMDB_BASE_URL}/search/movie"
    params = {
        'api_key': TMDB_API_KEY,
        'query': query,
        'language': 'en-US',
        'page': 1,
        'include_adult': False
    }
    
    response = requests.get(search_url, params=params)
    data = response.json()
    
    if response.status_code == 200 and data.get('results'):
        for movie in data['results'][:8]:
            processed_movie = process_tmdb_movie(movie, f"Matches your search: '{query}'")
            movies.append(processed_movie)
    
    return movies

def search_by_keywords(query):
    """Поиск по ключевым словам из запроса"""
    movies = []
    keywords = extract_main_keywords(query)
    
    for keyword in keywords[:3]:
        search_url = f"{TMDB_BASE_URL}/search/movie"
        params = {
            'api_key': TMDB_API_KEY,
            'query': keyword,
            'language': 'en-US',
            'page': 1,
            'include_adult': False
        }
        
        response = requests.get(search_url, params=params)
        data = response.json()
        
        if response.status_code == 200 and data.get('results'):
            for movie in data['results'][:4]:
                processed_movie = process_tmdb_movie(movie, f"Related to: '{keyword}'")
                movies.append(processed_movie)
    
    return movies

def search_by_genres(query):
    """Поиск фильмов по жанрам, соответствующим запросу"""
    movies = []
    genre_ids = extract_genres_from_query(query)
    
    for genre_id in genre_ids[:2]:
        discover_url = f"{TMDB_BASE_URL}/discover/movie"
        params = {
            'api_key': TMDB_API_KEY,
            'with_genres': genre_id,
            'language': 'en-US',
            'sort_by': 'popularity.desc',
            'page': 1,
            'include_adult': False
        }
        
        response = requests.get(discover_url, params=params)
        data = response.json()
        
        if response.status_code == 200 and data.get('results'):
            for movie in data['results'][:4]:
                processed_movie = process_tmdb_movie(movie, "Popular in this genre")
                movies.append(processed_movie)
    
    return movies

def extract_main_keywords(query):
    """Извлекаем основные ключевые слова из запроса"""
    stop_words = {'i', 'want', 'a', 'the', 'and', 'or', 'with', 'in', 'on', 'at', 'to', 'for', 'of', 'movie', 'film', 'series'}
    words = query.lower().split()
    keywords = [word for word in words if word not in stop_words and len(word) > 2]
    
    return keywords[:5]

def extract_genres_from_query(query):
    """Определяем жанры по ключевым словам в запросе"""
    query_lower = query.lower()
    genre_map = {
        'comedy': 35, 'funny': 35, 'humor': 35, 'комедия': 35, 'смешн': 35,
        'drama': 18, 'emotional': 18, 'serious': 18, 'драма': 18, 
        'action': 28, 'adventure': 12, 'боевик': 28, 'экшен': 28,
        'romance': 10749, 'love': 10749, 'romantic': 10749, 'любов': 10749, 'роман': 10749,
        'thriller': 53, 'suspense': 53, 'триллер': 53,
        'horror': 27, 'scary': 27, 'ужас': 27, 'хоррор': 27,
        'sci-fi': 878, 'fantasy': 14, 'science': 878, 'фантастика': 878,
        'mystery': 9648, 'detective': 9648, 'мистика': 9648, 'детектив': 9648,
        'animation': 16, 'animated': 16, 'cartoon': 16, 'анимация': 16, 'мультфильм': 16,
        'family': 10751, 'children': 10751, 'семейный': 10751,
        'documentary': 99, 'документальный': 99
    }
    
    found_genres = []
    for keyword, genre_id in genre_map.items():
        if keyword in query_lower:
            found_genres.append(genre_id)
    
    return list(set(found_genres))

def process_tmdb_movie(movie, reason):
    """Обрабатываем данные фильма из TMDB"""
    year = 'Unknown'
    if movie.get('release_date'):
        try:
            year = datetime.strptime(movie['release_date'], '%Y-%m-%d').year
        except:
            year = 'Unknown'
    
    genre_names = get_genre_names(movie.get('genre_ids', []))
    
    rating = round(movie.get('vote_average', 0), 1)
    vote_count = movie.get('vote_count', 0)
    
    rating_display = f"⭐ {rating}/10"
    if vote_count > 0:
        rating_display += f" ({vote_count} votes)"
    
    return {
        'id': movie['id'],
        'title': movie['title'],
        'original_title': movie.get('original_title', ''),
        'year': year,
        'genres': genre_names,
        'rating': rating,
        'rating_display': rating_display,
        'description': movie.get('overview', 'No description available'),
        'poster': f"{TMDB_IMAGE_BASE}{movie['poster_path']}" if movie.get('poster_path') else None,
        'backdrop': f"{TMDB_IMAGE_BASE}{movie['backdrop_path']}" if movie.get('backdrop_path') else None,
        'reason': reason,
        'popularity': movie.get('popularity', 0)
    }

def get_genre_names(genre_ids):
    """Получаем названия жанров по их ID"""
    genre_map = {
        28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy',
        80: 'Crime', 99: 'Documentary', 18: 'Drama', 10751: 'Family',
        14: 'Fantasy', 36: 'History', 27: 'Horror', 10402: 'Music',
        9648: 'Mystery', 10749: 'Romance', 878: 'Science Fiction',
        10770: 'TV Movie', 53: 'Thriller', 10752: 'War', 37: 'Western'
    }
    
    return [genre_map.get(genre_id, 'Unknown') for genre_id in genre_ids[:3]]

def remove_duplicates(movies):
    """Убираем дубликаты фильмов"""
    unique_movies = []
    seen_ids = set()
    
    for movie in movies:
        if movie['id'] not in seen_ids:
            unique_movies.append(movie)
            seen_ids.add(movie['id'])
    
    return unique_movies

if __name__ == '__main__':
    app.run(debug=True, host='127.0.0.1', port=5000)