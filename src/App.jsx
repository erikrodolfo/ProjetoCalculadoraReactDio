import { useState } from 'react'
import { Button } from './components/Button'
import Input from './components/Input'
import { Container, Content, Row} from "./styles"

const App = () => {
const [ currentNumber, setCurrentNumber ] = useState('0')
const [firstNumber, setFirstNumber] = useState('0')
const [operation, setOperation] = useState('')

const handleAddNumber = (num) => {
  setCurrentNumber(prev => `${prev === '0' ? '' : prev}${num}`)
}

const handleOnClear = () => {
  setCurrentNumber('0')
  setFirstNumber('0')
}

const handleSumNumber = () => {
  if(firstNumber === '0') {
    setFirstNumber(String(currentNumber))
    setCurrentNumber('0')
    setOperation('+')
  } else {
    const sum = Number(firstNumber) + Number(currentNumber)
    setCurrentNumber(String(sum))
    setOperation('')
  }
}

const handleRemNumber = () => {
  if(firstNumber === '0') {
    setFirstNumber(String(currentNumber))
    setCurrentNumber('0')
    setOperation('-')
  } else {
    const rem = Number(firstNumber) - Number(currentNumber)
    setCurrentNumber(String(rem))
    setOperation('')
  }
}

const handleDivisionNumber = () => {
  if(firstNumber === '0') {
    setFirstNumber(String(currentNumber))
    setCurrentNumber('0')
    setOperation('/')
  } else {
    const division = Number(firstNumber) / Number(currentNumber)
    setCurrentNumber(String(division))
    setOperation('')
  }
}

const handleMultiplyNumber = () => {
  if(firstNumber === '0') {
    setFirstNumber(String(currentNumber))
    setCurrentNumber('0')
    setOperation('x')
  } else {
    const multiply = Number(firstNumber) * Number(currentNumber)
    setCurrentNumber(String(multiply))
    setOperation('')
  }
}

const handleEquals = () => {
  if(firstNumber !== '0' && operation !== '' && currentNumber !== '0') {
    switch(operation) {
      case '+':
        handleSumNumber()
        break;
      case '-':
        handleRemNumber()
        break;
      case '/':
        handleDivisionNumber()
        break;
      case 'x':
        handleMultiplyNumber()
        default:
          break;
    }
  } 
}

  return (
      <Container>
        <Content>
          <Input value={currentNumber}/>
          <Row>
            <Button label="<"onClick={() => handleAddNumber('')}/>
            <Button label="AC" onClick={handleOnClear}/>
            <Button label="%" onClick={() => handleAddNumber('')}/>
            <Button label="/" onClick={handleDivisionNumber}/>
          </Row>
          <Row>
            <Button label="7" onClick={() => handleAddNumber('7')}/>
            <Button label="8" onClick={() => handleAddNumber('8')}/>
            <Button label="9" onClick={() => handleAddNumber('9')}/>
            <Button label="x" onClick={handleMultiplyNumber}/>
          </Row>
           <Row>
            <Button label="4" onClick={() => handleAddNumber('4')}/>
            <Button label="5" onClick={() => handleAddNumber('5')}/>
            <Button label="6" onClick={() => handleAddNumber('6')}/>
            <Button label="-" onClick={handleRemNumber}/>
          </Row>
           <Row>
            <Button label="1" onClick={() => handleAddNumber('1')}/>
            <Button label="2" onClick={() => handleAddNumber('2')}/>
            <Button label="3" onClick={() => handleAddNumber('3')}/>
            <Button label="+" onClick={handleSumNumber}/>
          </Row>
           <Row>
            <Button label="." onClick={() => handleAddNumber('.')}/>
            <Button label="0" onClick={() => handleAddNumber('0')}/>
            <Button label="," onClick={() => handleAddNumber(',')}/>
            <Button label="=" onClick={handleEquals}/>
          </Row>
        </Content>
      </Container>
  )
}

export default App
