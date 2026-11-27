import { useState ,useEffect} from 'react'
import Header from '../components/Header'
import Body from '../components/Body';
import { useSelector } from 'react-redux'
import PopupMenu from '../ui/PopupMenu';
import Footer from '../components/Footer';


function GuestLayout() {

  const menuStatus = useSelector(state=>state.UI.menuOpened) 
  useEffect(()=>{
        console.log('the menu status from the app : ',menuStatus) 

  },[menuStatus])
  


  return (
    <>
    
    
      <Header/>
      <Body/>
      {
        menuStatus && <PopupMenu/>   
      }
      <Footer/>

    </>

  )
}

export default GuestLayout;
