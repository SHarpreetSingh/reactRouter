import { Form } from "react-router-dom"


export const contactData = async ({ request }) => {
    try {
        const data = await request.formData()
        console.log(Object.fromEntries(data))
        return null
    } catch (error) {
        console.log(error)
    }
}


export const Conatct = () => {

    return (
        <>
            <section className="contact-section">
                <h2 className="contact-title">
                    contact
                </h2>
                <p>
                    Get in touch
                </p>

                <div className="contact-form">
                    <div>
                        <Form method="post"  
                        className="form-field"
                        action="/contact">
                            <div>
                                <div>
                                    <label htmlFor="username">full name</label>
                                    <input type="text"
                                        name="username"
                                        id=""
                                        autoComplete="off"
                                        placeholder="username"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email">Email</label>
                                    <input type="text"
                                        name="email"
                                        id=""
                                        autoComplete="off"
                                        placeholder="email@"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="message">Message</label>
                                <textarea
                                    name="message"
                                    id=""
                                    autoComplete="off"
                                    placeholder="message"
                                ></textarea>
                            </div>

                            <button type="submit">
                                Submit
                            </button>

                        </Form>
                    </div>
                </div>

            </section>


        </>
    )
}