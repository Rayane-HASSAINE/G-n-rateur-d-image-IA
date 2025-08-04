import React, { useState } from 'react'
import './ImageGenerator'
import default_image from '../../assets/default_image.svg'
const ImageGenerator = () => {
    
    const [image_url, setimage_url] = useState("/")

    return (
        <div className='ai-image-generator'>
            <div className='header'>
                AI Image  <span>Generator</span></div>
            <div className='img-loading'>
                <div className="image"><img src={default_image} alt="" /></div>
            </div>
            <div className="search-box">
                <input type="text" className='text-input' placeholder='Describe what you want to see' />
                <div className="generate-btn">Generate</div>
            </div>
        </div>
    )
}

export default ImageGenerator