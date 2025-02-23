import DropDown from './component/DropDown.jsx';
import SparklesPreview from './component/ResourceHeader.jsx';

import SearchBar from './component/SearchBar.jsx';

function Resource() {
    return ( 
        <div className=''>
          
            <SparklesPreview />
            <SearchBar/>
            <DropDown />
            {/* <Chatbot/> */}
            
            
            
        </div>
     );
}

export default Resource;