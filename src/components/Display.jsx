import { useState } from 'react'
import Card from './Card'

function Display() {
    const [array, setArray] = useState(Array(12).fill(null))
    const num = [1, 5, 6, 3, 4, 2, 6, 1, 3, 2, 4, 5]
    const [firstIndex, setFirstIndex] = useState(null)

    const handleClick = (index) => {
        if (array[index] !== null) return

        const updated = [...array]
        updated[index] = num[index]

        setArray(updated)
        if (firstIndex === null) {
            setFirstIndex(index)
            return
        }
        if (num[firstIndex] === num[index]) {
            setFirstIndex(null)
        } else {
            setTimeout(() => {
                const reset = [...updated]
                reset[firstIndex] = null
                reset[index] = null

                setArray(reset)
                setFirstIndex(null)
            }, 700)
        }
    }

    return (
        <div className='flex flex-col items-center justify-center min-h-screen bg-blue-300'>
            <header className='text-3xl font-bold mb-6'>
                Card Game
            </header>

            <div className='grid grid-cols-4 gap-4'>
                {array.map((item, index) => (
                    <Card key={index} item={item} handleClick={() => handleClick(index)} />
                ))}
            </div>
        </div>
    )
}

export default Display