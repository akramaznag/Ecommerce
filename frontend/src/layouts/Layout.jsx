import { useState ,useEffect} from 'react'
import Header from '../components/Header'
import Body from '../components/Body';
import { useSelector } from 'react-redux'
import PopupMenu from '../ui/PopupMenu';
import SearbarPopup from '../ui/SearbarPopup';
import Footer from '../components/Footer';
import ProductPopUp from '../ui/ProductPopUp';


function Layout() {

  const menuStatus = useSelector(state=>state.UI.menuOpened);
  const searchBarStatus = useSelector(state=>state.UI.searchBarOpened);
  const productPopup =useSelector(state=>state.UI.productPopup);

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
      {
        searchBarStatus && <SearbarPopup/>
      }
      {
        productPopup && <ProductPopUp/>
      }
      
      <Footer/>

    </>

  )
}

export default Layout;
