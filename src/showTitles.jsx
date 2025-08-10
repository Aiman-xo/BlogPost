import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';

function ShowTitles() {
    let [dataT, setData] = useState([]);
    // let nav = useNavigate()

    async function getTitle() {
        const resp = await axios.get('http://localhost:3000/blog');
        const data = resp.data;
        setData(data)
    }
    useEffect(() => {
        getTitle();
    }, [])
    return (
        <div>
            <h3 style={{ fontFamily: 'roboto' }}>Titles:</h3>
            {
                dataT.map((val) => {
                    return <div key={val.id}>
                        <Link to={`/blogs/${val.id}/${val.title}/${val.blog}`} className='text-decoration-none
                        fs-5 text-warning 
                        '>{val.title}</Link>
                    </div>
                })
            }
        </div>
    )
}

export default ShowTitles