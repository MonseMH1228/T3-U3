import react from "react";
import data from "../data/partidos.json";



function Schedule(){
    //Funsion convierte objetos json a objetos de React
    const games = Object.values(data.games);
    return(
        <div className="container mt-4">
            <h1 className="text-center mb-4">Game Schedule</h1>
            <table className="table table-striped">
                <thead className="table-dark ">
                    <tr>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Teams</th>
                    </tr>
                </thead>
                <tbody>
                    {games.map((game, index)=>{
                        return(
                            <tr key={index}>
                                <td>{game.date}</td>
                                <td>{game.time}</td>
                                <td>{game.teams}</td>
                            </tr>
                        )
                    })}
                    <tr>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}

export default Schedule;