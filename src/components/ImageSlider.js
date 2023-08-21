import { useState } from "react"
import "/src/styles/obra.css"

const ImageSlider = ({slides}) => {
    
    const [currentIndex, setCurrentIndex] = useState(0)
    
    const slideStyles = {
        backgroundImage: `url(${slides[currentIndex].url})`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        height: '100%',
        borderRadius: '10px'
    }
    

    const goToPrevious = () => {
        const isFirstSlide = currentIndex === 0
        const newIndex = isFirstSlide ? slides.length -1 : currentIndex -1;
        setCurrentIndex(newIndex);
    }

    const goToNext = () => {
        const isLastSlide = currentIndex === slides.length -1
        const newIndex = isLastSlide ? 0 : currentIndex +1
        setCurrentIndex(newIndex);
    }

    return(
        <div className="sliderStyles">
            <div className="leftArrow" onClick={goToPrevious}>
                <i className="fa-solid fa-chevron-left" style={{margin: '0 10px'}}></i>
            </div>
            <div className="rightArrow" onClick={goToNext}>
                <i className="fa-solid fa-chevron-right" style={{margin: '0 10px'}}></i>
            </div>
            <div style={slideStyles}></div>
        </div>
    )
}

export default ImageSlider;