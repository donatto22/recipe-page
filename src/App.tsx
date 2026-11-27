import { VStack } from '@chakra-ui/react'
import Nav from './components/Nav'
import RecipeDetails from './components/RecipeDetails'

const App = () => {
  return (
    <VStack w='70%' m='0 auto'>
      <Nav />
      <RecipeDetails />
    </VStack>
  )
}

export default App