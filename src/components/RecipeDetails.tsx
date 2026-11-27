import { Avatar, Divider, Heading, HStack, Text, VStack } from '@chakra-ui/react'
import { FiTrendingUp } from 'react-icons/fi'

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
        </VStack>
    )
}

export default RecipeDetails