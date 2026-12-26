import Header from 'src/components/Navbar/Navbar'
import Footer from 'src/components/Footer/Footer'
const StoriesLayout = ({children}:{children?:React.ReactNode}) => <><Header/><main id="main-content">{children}</main><Footer/></>
export default StoriesLayout
