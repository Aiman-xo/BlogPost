

import { useParams } from 'react-router-dom';

function ShowContent() {

    const { title, blog } = useParams();

    return (
        <div style={{


        }} >


            <h1 style={{ marginBottom: '30px' }}>{title}</h1>
            <h5 style={{ opacity: '0.5' }}>Content:</h5>
            <p>{blog}</p>
        </div>
    )
}

export default ShowContent