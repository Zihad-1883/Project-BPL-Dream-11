import React from 'react';
import { FaFlag } from "react-icons/fa";

const AvailablePlayers = ({player}) => {
    console.log(player)
    return (
        <div className="container mx-auto grid grid-cols-3 gap-10">
             {
                player.map((eachPlayer) => {
                    // console.log(eachPlayer)
                    return <div className="card bg-base-300 w-96 shadow-xl p-6">
                <figure>
                    <img
                    className="w-full h-90"
                    src={eachPlayer.image}
                    alt="player"/>
                </figure>
                <div className="card-body">
                    <h2 className="card-title text-2xl font-semibold">{eachPlayer.player_name}</h2>
                    <div className="flex justify-between items-center">
                        <div className="flex justify-center items-center gap-2">
                            <FaFlag></FaFlag>
                            <p>{eachPlayer.player_country}</p>
                        </div>
                        <button className='btn'>{eachPlayer.player_type}</button>
                    </div>
                    <div className="divider"></div>
                    <div className="space-y-4">
                        <h2 className="font-bold">Rating</h2>
                        <div className="grid grid-cols-2 justify-between items-center">
                            <h2 className="font-bold">{eachPlayer.batting_style}</h2>
                            <h2 className="font-bold">{eachPlayer.bowling_style}</h2>
                        </div>
                        <div className="grid grid-cols-2 justify-between items-center">
                            <h2 className="font-bold">Price: {eachPlayer.price}</h2>
                            <button className='btn'>Choose Player</button>
                        </div>
                    </div>
                </div>
                    </div>
                })
             }       
        </div>
    );
};

export default AvailablePlayers;