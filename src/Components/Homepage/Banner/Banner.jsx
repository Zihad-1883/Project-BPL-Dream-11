import React from 'react';
import BannerImg from '../../../assets/Frame 8.png'

const Banner = () => {
    return (
        <div className='w-[90%] md:container mx-auto'>
            <img className='w-full' src={BannerImg}></img>
        </div>
        // < className="min-h-[545px] max-w-[80%] container mx-auto" style={{backgroundImage : `url('${BannerImg}')`, backgroundRepeat : 'no-repeat'}}>
    );
};

export default Banner;