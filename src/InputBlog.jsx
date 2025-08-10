import React, { useReducer, useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function reducFun(prev, action) {

    switch (action.type) {
        case 'input':
            return {
                ...prev,
                title: action.payload
            }
        case 'blog':
            return {
                ...prev,
                blog: action.payload
            }

        case 'error':
            return {
                ...prev,
                error: action.payload
            }
        case 'reset':
            return {
                title: '',
                blog: "",
                error: ''
            }
    }
}

function InputBlog() {
    let nav = useNavigate();

    let [state, dispatch] = useReducer(reducFun, { title: '', blog: '' })

    // let id = 0;
    // function generateID() {
    //     id++
    //     return id;
    // }


    function Submit(e) {
        e.preventDefault();
        if (state.title && state.blog !== '') {
            async function PostBlog() {
                await axios.post('http://localhost:3000/blog', {

                    title: state.title,
                    blog: state.blog
                })

                dispatch({ type: 'reset' })

            }

            PostBlog();
        }
        else {
            dispatch({
                type: 'error',
                payload: 'Please input Something'
            })
        }
    }
    return (
        <div className=' container '>

            <h4 style={{
                opacity: '0.5',
                marginBottom: '20px'
            }}>Enhance your Creativity.</h4>
            <form action="" onSubmit={Submit} style={{ width: '500px', margin: 'auto' }}>
                <input type="text" onChange={(e) => dispatch({

                    type: 'input',
                    payload: e.target.value

                })} className='form-control' placeholder='Enter the Title' style={{ fontSize: '14px', opacity: '0.5' }}
                    value={state.title} /><br />
                <textarea name="" id="" onChange={(e) => dispatch({

                    type: 'blog',
                    payload: e.target.value

                })} className='form-control ' placeholder='Enter your blog' style={{ fontSize: '14px', opacity: '0.5' }}
                    value={state.blog}></textarea><br />

                <button type='submit' className='btn btn-success me-3'>Submit</button>
                <button onClick={() => nav('/titles')} className='btn btn-primary '>Show Titles</button>
            </form>

            <h4 className='text-danger mt-3' style={{ fontSize: '16px' }}>{state.error}</h4>
        </div>
    )
}

export default InputBlog