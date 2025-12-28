import { useState } from 'react';
import './App.css'
import Item from './Item';


export function App(){
    const [Turno, setTurno] = useState(0)
    const [Letra, setLetra] = useState("X")
    const [Color, setColor] = useState("Rojo")
    const [hoverColor, setHoverColor] = useState('#ff0303')
    const [Win, setWin] = useState(0)
    const [Enabled, setEnabled] = useState('none')
    const [opacity, setOpacity] = useState(0)
    const [Empate, setEmpate] = useState(0)
    

    const [matrix, setMatrix] = useState([
        [2, 2, 2],
        [2, 2, 2],
        [2, 2, 2]
    ])

    function addMatrix (item){
        let fila = Math.floor(item/3)
        let columna = item % 3

        let newMatrix = [...matrix]
        newMatrix[fila][columna] = Turno
        
        setMatrix(newMatrix)
    }

    function checkWin(matrix) {
        for (let i = 0; i<3; i++) {
            if (matrix[i][0] === matrix[i][1] && matrix[i][1] === matrix[i][2] && matrix[i][0] !== 2) {
                return true;
            }
            if (matrix[0][i] === matrix[1][i] && matrix[1][i] === matrix[2][i] && matrix[0][i] !== 2) {
                return true;
            }
        }

        if (matrix[0][0] === matrix[1][1] && matrix[1][1] === matrix[2][2] && matrix[0][0] !== 2) {
            return true;
        }

        if (matrix[0][2] === matrix[1][1] && matrix[1][1] === matrix[2][0] && matrix[0][2] !== 2) {
            return true;
        }

        let celdasUse = 0

        for (let fila of matrix){
            for (let item of fila){
                if (item != 2)
                    celdasUse++
            }
        }

        if (celdasUse === 9){
            setEmpate(1)
            setEnabled('auto')
        }

        return false
    }

    function onChange(item){
        addMatrix(item)
        if (checkWin(matrix)){
            if(Turno === 1){
                setWin('O')
                setEnabled('auto')
                setOpacity(1)
            }
                
            if(Turno === 0){
                setWin('X')
                setEnabled('auto')
                setOpacity(1)
            }
        }
        setTurno(Turno === 0 ? 1 : 0)
        setLetra(Turno === 0 ? "O" : "X")
        setColor(Turno === 0 ? "Azul" : "Rojo")
        setHoverColor(Turno === 0 ? '#0303ff'  : '#ff0303');
        return Turno
    }
    return(
        <div className='container'>
            <div className='Turno'>Turno
                <div className={"turno " + Color}>{Letra}</div>
            </div>
            <div className='container-items'>
                <Item Turno={() => onChange(0)} hover={hoverColor} win={Enabled === 'auto' ? 'none' : ''}/>
                <Item Turno={() => onChange(1)} hover={hoverColor} win={Enabled === 'auto' ? 'none' : ''}/>
                <Item Turno={() => onChange(2)} hover={hoverColor} win={Enabled === 'auto' ? 'none' : ''}/>
                <Item Turno={() => onChange(3)} hover={hoverColor} win={Enabled === 'auto' ? 'none' : ''}/>
                <Item Turno={() => onChange(4)} hover={hoverColor} win={Enabled === 'auto' ? 'none' : ''}/>
                <Item Turno={() => onChange(5)} hover={hoverColor} win={Enabled === 'auto' ? 'none' : ''}/>
                <Item Turno={() => onChange(6)} hover={hoverColor} win={Enabled === 'auto' ? 'none' : ''}/>
                <Item Turno={() => onChange(7)} hover={hoverColor} win={Enabled === 'auto' ? 'none' : ''}/>
                <Item Turno={() => onChange(8)} hover={hoverColor} win={Enabled === 'auto' ? 'none' : ''}/>
            </div>
            <div className='Cartel' style={{opacity: opacity, pointerEvents: Enabled}}>
                <strong>EL GANOR ES</strong>
                <div className={'Cartel ' + (Color === 'Rojo' ? 'Azul' : 'Rojo')}>{Win}</div>
                <button className='Reintentar' onClick={() => window.location.reload()}>Reintentar</button>
            </div>
            <div className='Cartel' style={{opacity: Empate, pointerEvents: Enabled}}>
                <strong>EMPATE</strong>
                <button className='Reintentar' onClick={() => window.location.reload()}>Reintentar</button>
            </div>
        </div>
    );
}