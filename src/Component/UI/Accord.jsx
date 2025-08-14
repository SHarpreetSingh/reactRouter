import { useEffect, useState } from 'react'
import faq from '../../Api/AccordJson.json'
import './accordion.css';

export const Accordion = () => {
    const [data, setdata] = useState([])
    const [ActiveId, setActiveId] = useState(null)
    // console.log(faq)

    useEffect(() => {
        setdata(faq)
    }, [])

    const handleButton = (id) => {
        // console.log(id)
        setActiveId((prev) => (prev === id) ? null : id)
    }


    return (
        <>
            <section className="accordion-section">
                <h1>The Accordion</h1>
                <ul className="accordion-list">
                    {
                        data.map((curentElem) => {
                            // This variable now correctly determines if the current item is active
                            const isActive = ActiveId === curentElem.id;

                            return (
                                <li key={curentElem.id}
                                    className="accordion-item">
                                    <div className="accordion-title-container">
                                        <p>
                                            {curentElem.title}
                                        </p>
                                        <button
                                            onClick={() => handleButton(curentElem.id)}
                                            className="accordion-button">
                                            {ActiveId ?  "-" : "+"}
                                        </button>
                                    </div>


                                    {isActive && (
                                        <p className="accordion-content">
                                            {curentElem.content}</p>
                                    )}
                                </li>
                            )
                        })
                    }
                </ul>
            </section>
        </>
    )
}

