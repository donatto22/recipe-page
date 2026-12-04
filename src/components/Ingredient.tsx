import { HStack, Text } from '@chakra-ui/react'
import { useState } from 'react'
import { FiCheckCircle, FiCircle } from 'react-icons/fi'

const Ingredient = ({ text }) => {
    const [state, setState] = useState(false)

    return (
        <HStack onClick={() => setState(prev => !prev)} _hover={{ cursor: 'pointer' }} userSelect='none'>
            {
                state == true ? <FiCheckCircle color='orange' /> : <FiCircle />
            }
            <Text textDecoration={state == true ? 'line-through' : 'none'}
                color={state == true ? 'gray' : 'black'}>{text}</Text>
        </HStack>
    )
}

export default Ingredient