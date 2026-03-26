import React, { use, useState } from 'react';
import AvailablePlayers from '../Available Players/AvailablePlayers';
import SelectedPlayers from '../Selected Players/SelectedPlayers';

const Players = ({playersPromise}) => {
    // console.log(playersPromise);
    const player = use(playersPromise);
    // console.log(player)

    const [selectedBtnType , setSelectedBtnType] = useState("available")

    return (
        <div className="container mx-auto my-12">
            <div className="flex justify-between items-center mb-8">
                <div>
                    {selectedBtnType === "available" ? <h2 className="text-3xl font-bold">Available Players</h2> : <h2 className="text-3xl font-bold">Selected Player (4/6)</h2>}
                </div>
                <div>
                    <button
                    onClick={() => setSelectedBtnType('available')}
                     class={`btn ${selectedBtnType === "available" ? "bg-[#E7FE29]" : "bg-none"} rounded-r-none rounded-l-xl`}>Available</button>
                    <button
                    onClick={() => setSelectedBtnType('selected')} 
                    class={`btn ${selectedBtnType === "selected" ? "bg-[#E7FE29]" : "bg-none"} rounded-l-none rounded-r-xl`}>Selected (0)</button>
                </div>
            </div>
            {selectedBtnType === "available" ? <AvailablePlayers player={player}></AvailablePlayers> : <SelectedPlayers></SelectedPlayers>}
        </div>
    );
};

export default Players;