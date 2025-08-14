import { useEffect, useState } from "react";
import { getPost, createPost, delePost, updatePost } from "../Api/ReadPost";
import PostDetails from "../Component/UI/PostDetails";
import "../Component/UI/post.css";

// Simple placeholder component for
const Post = () => {
    const [posts, setPosts] = useState([])

    const [inptData, setInptData] = useState({
        title: "",
        body: ""
    })

    const [updateData, setUpdateData] = useState({})

    const getPostData = async () => {
        const { data } = await getPost()
        // console.log(data)
        setPosts(data)
    }

    useEffect(() => {
        getPostData()
    }, [])

    const HandleInputChange = async (e) => {
        const { name, value } = e.target

        setInptData((prev) => {
            return {
                ...prev,
                [name]: value
            }
        })
    }

    const HandleFormSubmit = async (e) => {
        e.preventDefault();
        console.log(e.nativeEvent.submitter.value)

        if (e.nativeEvent.submitter.value === "Add Notes") {
            const resp = await createPost(inptData)
            // console.log("resp", resp, "inptData", inptData)
            if (resp.status !== 201) {
                return <p>{resp}</p>
            }

            setPosts([...posts, resp.data])
            setInptData({
                title: "",
                body: ""
            })
        }
        if (e.nativeEvent.submitter.value === "Edit Notes") {
            editPostData()
        }
    }

    const editPostData = async () => {
        // console.log( inptData)
        const resUpdate = await updatePost(updateData.id, inptData)
        console.log("resUpdate", resUpdate);
        if (resUpdate.status !== 200) {
            return <p>{resUpdate}</p>
        }

        setPosts((prevArr) => {
            console.log(prevArr)
            return prevArr.map((prevObj) => {
                return prevObj.id === resUpdate.data.id ? resUpdate.data : prevObj
            })
        })
        setInptData({
            title: "",
            body: ""
        })
        setUpdateData({})
    }

    const delePostData = async (id) => {
        const res = await delePost()
        console.log("res")
        if (res.status === 200) {
            const filteredPost = posts.filter((pst) => pst.id !== id)
            setPosts(filteredPost)
        } else {
            return <p>"No post dele"</p>
        }
    }

    const handleUpdateData = (post) => {
        // console.log("post=>",post)
        const { title, id } = post

        setUpdateData({
            title,
            id
        })
    }

    useEffect(() => {
        // console.log("updateData",updateData)
        updateData
            &&
            setInptData({
                title: updateData.title || "",
                body: updateData.body || "",
            })
    }, [updateData])

    let isEmpty = Object.keys(updateData).length === 0

    return (
        <>
            <section>
                <form
                    onSubmit={HandleFormSubmit}
                >
                    <label htmlFor="title">Title</label>
                    <input type="text" value={inptData.title}
                        name="title"
                        onChange={HandleInputChange}
                        autoComplete="off"
                        placeholder="Add title ..."
                    />

                    <label htmlFor="Desc">Desc: </label>
                    <input type="" />

                    <button value={isEmpty ? "Add Notes" : "Edit Notes"}>
                        {isEmpty ? "Add Notes" : "Edit Notes"}
                    </button>

                </form>
            </section>

            <section className="main-sec">
                <section className="sec-post">
                    <ol>
                        {
                            posts.map((post) =>
                                <PostDetails key={post.id}
                                    post={post}
                                    delePostData={delePostData}
                                    handleUpdateData={handleUpdateData}
                                />
                            )
                        }
                    </ol>
                </section>

            </section>
        </>
    );
};

export default Post