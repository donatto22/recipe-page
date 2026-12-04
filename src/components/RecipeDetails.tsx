import { Avatar, Divider, Heading, HStack, Image, Text, VStack } from '@chakra-ui/react'
import { FiTrendingUp } from 'react-icons/fi'
import RecipeSteps from './RecipeSteps'

const RecipeDetails = () => {
    return (
        <VStack>
            {/* Descripcion */}
            <VStack align='start' gap='2em'>
                <VStack align='start' gap='1.6em'>
                    <HStack>
                        <HStack>
                            <FiTrendingUp />
                            <Text>  85% would make this again</Text>
                        </HStack>
                    </HStack>

                    <Heading size='3xl'>Strawberry Cream Cheesecake</Heading>

                    <HStack>
                        <Avatar size='sm' name='Prosper Otemuyiwa' src='https://bit.ly/prosper-baba' />
                        <Text>Prosper Otemuyiwa</Text>
                    </HStack>
                </VStack>

                <Divider />

                <Text fontSize='2xl'>
                    One thing I learned living in the Canarsie section of Brooklyn, NY was how to cook a good Italian meal. Here is a recipe I created after having this dish in a restaurant. Enjoy!
                </Text>
            </VStack>

            {/* Video */}
            <Image src='https://images.pexels.com/photos/36466434/pexels-photo-36466434.jpeg' borderRadius={20} mt={10} mb={20} />

            {/* Contenido de la receta */}
            <RecipeSteps />
        </VStack>
    )
}

export default RecipeDetails