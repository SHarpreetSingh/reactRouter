import axios from "axios"

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com"
})


export const getPost = () => {
    return api.get("/posts")
}


export const createPost = (post) => {
    return api.post("/posts", post)
}


export const delePost = (id) => {
    return api.delete(`/posts/${id}`)
}


export const updatePost = (id, post) => {
        console.log(id)

    return api.put(`/posts/${id}`, post)
}
