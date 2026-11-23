import {useEffect, useId, useMemo, useReducer, useState} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import img from './assets/vite.svg'
import * as React from "react";
import { Route, Routes, Link, useParams, useLocation, useNavigate } from 'react-router-dom'

function HelloWorld(props : {name:string}){
    return <h4>Hola {props.name}</h4>
}

type Prop = {
    name: string
    age?: number
}
function HelloWorld2(props: Prop){
    return <>
        <h4>Hola {props.name}</h4>
        {props.age && <p>Age: {props.age}</p>}
    </>

}
function Counter() {
    const [counter, setCounter] = useState(0)
    return <>
        <div>{counter}</div>
        <button onClick={()=> setCounter(prev=> prev-1)}>-</button>
        <button onClick={()=> setCounter(prev=> prev+1)}>+</button>
    </>
}

function App2() {
    const  [name, setName] = useState('World')

    const nombre = useParams();
    function myReducer(state: any, action: any){
        return {
            age: state.age + 1
        }
    }
    const resultado = useMemo(()=> {
        return name + name
    }, [name])

    const [state, reducer] = useReducer(myReducer, {age: 45})



    useEffect(()=>{

        if(name)
        {
            console.log(name + 'xd' + resultado)
            console.log(state.age)
        }
    })

    function onClick(e: React.MouseEvent<HTMLButtonElement>){
        e.preventDefault()
        e.stopPropagation()

        setName(prev => prev === "React" ? "World" : "React")

        reducer('xd')
    }
    const props = {name, age: 5}
  return (
      <>
          {
              nombre.nombre
          }
          <HelloWorld name={name}></HelloWorld>
          <HelloWorld2 name={name} age={5}></HelloWorld2>
          <HelloWorld2 {...props}></HelloWorld2>
          <button onClick={onClick}>Click me</button>
          <Counter></Counter>
          <input onChange={(event) => setName(event.target.value)}/>
          <Post xd={5}/>
      </>
  )
}

function Post({xd}: {xd:5})
{
    const result = useMemo(()=> xd * xd, [xd])
    function search(formData: FormData){
        console.log(formData.get('name'))
    }

    const id = useId()
    return <>
        <form method={'get'} action={'https://www.google.com/search'} target='_blank'>
            <label htmlFor={id}>NOmbre</label>
            <input id={id} type={'text'} name={'q'}/>
            <button type={'submit'}>enviar</button>
        </form>
    </>
}

function Form1()
{
    function handleAction(formData: FormData)
    {
        const name = formData.get('name')
        const age =  formData.get('age')
       alert(name + ': age: ' + age)
    }
    return <>
        <form action={handleAction} style={{display:'flex', flexDirection:'column', width: '25rem', gap: '1.5rem'}}>
            <div>
                <label htmlFor={'name'}>Nombre: </label>
                <input id={'name'} type={'text'} name={'name'}/>
            </div>
            <div>
                <label htmlFor={'age'}>Edad: </label>
                <input id={'age'} type={'number'} name={'age'}/>
            </div>
            <div>
                <label htmlFor={'check'}>Man: </label>
                <input id={'check'} type={'checkbox'} name={'women'}/>
            </div>
            <button type={"submit"}>Send</button>
        </form>
    </>
}

export default function App(){
    return <>
        <Link to={"/"}>Form1</Link>
        <Link to={"/form2"}>Form2</Link>
        <Routes>
            <Route path={'/'} element={<Form1/>}></Route>
            <Route path={'/form2'} element={<App2/>}></Route>
        </Routes>
    </>
}


