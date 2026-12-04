import { Divider, Heading, HStack, Text, VStack } from '@chakra-ui/react'
import { FiPrinter } from 'react-icons/fi'
import Ingredient from './Ingredient'
import CheesecakeIngredients from './CheesecakeIngredients'

const PorcionItem = ({ title, text }) => {
    return (
        <VStack align='start' gap={0}>
            <Text fontSize='xs' textTransform='uppercase' color='gray'>{title}</Text>
            <Text>{text}</Text>
        </VStack>
    )
}

const PorcionList = () => {
    return (
        <HStack gap='2em'>
            <PorcionItem title='Prep Time' text='15 min' />
            <Divider orientation='vertical' h='40px' borderColor='gray' />

            <PorcionItem title='Prep Time' text='15 min' />
            <Divider orientation='vertical' h='40px' borderColor='gray' />

            <PorcionItem title='Servings' text='4 people' />
            <Divider orientation='vertical' h='40px' borderColor='gray' />
            <FiPrinter fontSize={24} />
        </HStack>
    )
}


const RecipeSteps = () => {
    return (
        <HStack w='100%'>
            {/* Instructions */}
            <VStack w='70%' align='start' gap='3em'>
                {/* Porciones */}
                <PorcionList />

                {/* Ingredientes */}
                <VStack align='start' gap='2em'>
                    <Heading fontSize='3xl'>Ingredients</Heading>

                    <VStack align='start'>
                        <Text fontWeight='bold' fontSize='lg'>For the crust</Text>
                        <VStack align='start' gap='1em' fontSize='xl'>
                            <Ingredient text='400g graham crackers' />
                            <Ingredient text='150g unsalted butters, melted' />
                        </VStack>
                    </VStack>

                    <VStack align='start'>
                        <Text fontWeight='bold' fontSize='lg'>For the cheesecake</Text>
                        <CheesecakeIngredients />
                    </VStack>
                </VStack>

                {/* Instrucciones */}
                <VStack>

                </VStack>
            </VStack>

            {/* Recomendations */}
            <VStack bgColor='blue' w='30%'>
                {/* Valor Nutricional - Nutricion facts */}
                <VStack>

                </VStack>

                {/* Fresh Recipes */}
                <VStack>

                </VStack>

                {/* Deliciousness to your inbox */}
                <VStack>

                </VStack>
            </VStack>
        </HStack >
    )
}

export default RecipeSteps