import { Navbar } from "flowbite-react";

import picture from '../assets/Editing_20251029_071303_0000-removebg-preview.png';

export function Header() {
  return (
    <Navbar fluid className="dark:bg-white shadow-[0_0_0_4px_rgba(0,0,0,0.25)] fixed top-0 left-0 right-0 z-10" >
      <Navbar.Brand href="#" className="ml-12">
        <img src={picture} alt="Portrait" className="max-w-full h-16" />
      </Navbar.Brand>
      <Navbar.Toggle />
      <Navbar.Collapse className="mr-12">
        <Navbar.Link href="#home">
          <p className="text-gray-700 hover:text-blue-500">Home</p>
        </Navbar.Link>
        <Navbar.Link href="#services">
          <p className="text-gray-700 hover:text-blue-500">Services</p>
        </Navbar.Link>
        <Navbar.Link href="#portfolio">
          <p className="text-gray-700 hover:text-blue-500">Portfolio</p>
        </Navbar.Link>
        <Navbar.Link href="#clients">
          <p className="text-gray-700 hover:text-blue-500">Clients</p>
        </Navbar.Link>
        <Navbar.Link href="#contact">
          <p className="text-gray-700 hover:text-blue-500">Contact</p>
        </Navbar.Link>
      </Navbar.Collapse>
    </Navbar>
  );
}
