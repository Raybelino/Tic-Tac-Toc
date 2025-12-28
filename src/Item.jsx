import { useState } from "react";

export default function Item({Turno, hover, win}){
    const [Visible, setVisible] = useState(0);
    const [Color, setColor] = useState("EQUI");
    const [Letra, setLetra] = useState("X");
    const [Usado, setUsado] = useState(false);


    function handleClick() {
        if (Usado || win) return;   

        if (Turno() === 0) {
            setColor("EQUI")
            setLetra("X")
            setVisible(1)
            Turno(1)
        } else {
            setVisible(1)
            setColor("CIRC")
            setLetra("O")
            Turno(0)
        }     
        setUsado(true)
    }

    return(
        <div className='item' style={{ '--hover-border': Visible ? '' : hover}} onClick={() => handleClick()}>
            <div className={Color} style={{opacity: Visible}}>{Letra}</div>
        </div>
    );
}