import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { decrementCount, buyMultiplicateur } from "../counterSlice";

function Amelioration(props)
{ 
    const dispatch = useDispatch();

    const count = useSelector((state) => state.counter.value);
    const [productionAuto, setProductionAuto] = useState(60);
    const [amelioration, setAmelioration] = useState([]);

    const multiplicateurAchats = useSelector(state => state.counter.multiplicateurAchats);
    
    const coutDynamique = Math.floor(props.cout * Math.pow(1.15, multiplicateurAchats));

    const show = () => {if(count >= props.cout)
    {
        dispatch(decrementCount(props.cout));
        setProductionAuto(prev => prev + props.bonus);
        setAmelioration(props.cout + 5);

        
    };
    }

    const handleBuyMultiplicateur = () => {
        if (count >= coutDynamique) {
            dispatch(decrementCount(coutDynamique));
            dispatch(buyMultiplicateur());
        }
    }    
    
    return (
        <div className="Amelioration">
            <p>Achetez un {props.nom}</p>
            <p>Coût : {props.cout}</p>
            <p>Bonus : {props.bonus}</p>
            <img src={props.image} alt={props.nom} width="150" height="150" style={{objectFit: 'cover', borderRadius: '10px'}}></img>

            <button onClick={show}> Acheter </button>

            <p>Coût : {coutDynamique}</p>

            <button onClick={handleBuyMultiplicateur}  disabled={count < coutDynamique}> Acheter multiplicateur </button>
        </div>

        
    )
}

export default Amelioration;