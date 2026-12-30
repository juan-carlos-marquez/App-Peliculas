import axios from "axios";
import { TMDB_API_KEY } from "../config";

const movieDB = axios.create({
    baseURL:"https://api.themoviedb.org/3/movie",
    params:{
        api_key: TMDB_API_KEY,
        language:'pt-BR'
    }
})

export default movieDB
