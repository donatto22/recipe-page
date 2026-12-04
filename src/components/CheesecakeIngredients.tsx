import { useState } from 'react'
import Ingredient from './Ingredient'
import { VStack } from '@chakra-ui/react'

const CheesecakeIngredients = () => {
    const [ingredients] = useState([
        '300g marshmallows',
        '175g unsalted butter, melted',
        '500g Philadelphia cream cheese, softened',
        '250ml thickened/whipping cream, warm',
        '3 tbsp powdered gelatin + 3 tbsp water',
        '5 drops purple food gel',
        '3 drops blue food gel'
    ])

    return (
        <VStack align='start' gap='1em' fontSize='xl'>
            {
                ingredients.map(i => (
                    <Ingredient text={i} />
                ))
            }
        </VStack>
    )
}

export default CheesecakeIngredients