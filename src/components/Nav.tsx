import { Avatar, Button, HStack, Image, Link, Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'
import { FiChevronDown, FiSearch } from 'react-icons/fi'

const Nav = () => {
    return (
        <HStack justifyContent='space-between' w='100%' py='2em'>
            <Image src='.' alt='Logo' />

            {/* Navegacion */}
            <HStack as='nav'>
                <Menu>
                    <MenuButton as={Button} rightIcon={<FiChevronDown />} variant='ghost'
                        _hover={{ color: 'orange' }}>
                        Actions
                    </MenuButton>
                    <MenuList>
                        <MenuItem>Download</MenuItem>
                        <MenuItem>Create a Copy</MenuItem>
                        <MenuItem>Mark as Draft</MenuItem>
                        <MenuItem>Delete</MenuItem>
                        <MenuItem>Attend a Workshop</MenuItem>
                    </MenuList>
                </Menu>

                <Menu>
                    <MenuButton as={Button} rightIcon={<FiChevronDown />} variant='ghost'
                        _hover={{ color: 'orange' }}>
                        Actions
                    </MenuButton>
                    <MenuList>
                        <MenuItem>Download</MenuItem>
                        <MenuItem>Create a Copy</MenuItem>
                        <MenuItem>Mark as Draft</MenuItem>
                        <MenuItem>Delete</MenuItem>
                        <MenuItem>Attend a Workshop</MenuItem>
                    </MenuList>
                </Menu>

                <Menu>
                    <MenuButton as={Button} rightIcon={<FiChevronDown />} variant='ghost'
                        _hover={{ color: 'orange' }}>
                        Actions
                    </MenuButton>
                    <MenuList>
                        <MenuItem>Download</MenuItem>
                        <MenuItem>Create a Copy</MenuItem>
                        <MenuItem>Mark as Draft</MenuItem>
                        <MenuItem>Delete</MenuItem>
                        <MenuItem>Attend a Workshop</MenuItem>
                    </MenuList>
                </Menu>

                <Link>Elements</Link>
                <Link>Buy</Link>
            </HStack>

            {/* Perfil y lupa */}
            <HStack>
                <FiSearch size='30px' />
                <Avatar size='sm' name='Kent Dodds' src='https://bit.ly/kent-c-dodds' />
            </HStack>
        </HStack>
    )
}

export default Nav