import axios from "axios"

const BASEURL = "http://localhost:3000"

let axiosInstance = axios.create({
    baseURL: BASEURL
})

export default axiosInstance