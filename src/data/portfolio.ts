import type { Company, Project } from '../types';

import fotokiteIcon from '../assets/icons/companies/fotokite.svg';
import anyboticsIcon from '../assets/icons/companies/anybotics.svg';
import kindredIcon from '../assets/icons/companies/kindred.svg';
import ocadoIcon from '../assets/icons/companies/ocado.svg';

import mazeTravellerIcon from '../assets/icons/projects/maze-traveller.svg';
import handlebarIcon from '../assets/icons/projects/handlebar.svg';
import bleSearchIcon from '../assets/icons/projects/ble-search.svg';
import cpapIcon from '../assets/icons/projects/cpap-system.svg';
import gestureLightIcon from '../assets/icons/projects/gesture-light.svg';
import turtlebotIcon from '../assets/icons/projects/turtlebot.svg';
import momifyIcon from '../assets/icons/projects/momify.svg';

export const companies: Company[] = [
  {
    id: 'fotokite',
    name: 'Fotokite',
    description:
      'Developed software for tethered drone systems used in public safety and emergency response scenarios.',
    techTags: ['Python', 'ROS', 'C++', 'Embedded Systems'],
    iconSrc: fotokiteIcon,
    defaultPosition: { x: -320, y: -140 },
  },
  {
    id: 'anybotics',
    name: 'ANYbotics',
    description:
      'Industrialization Software Engineer focused on manufacturing and deployment pipelines for ANYmal legged robots.',
    techTags: ['Python', 'ROS 2', 'C++', 'CI/CD', 'Docker'],
    iconSrc: anyboticsIcon,
    defaultPosition: { x: 300, y: -160 },
  },
  {
    id: 'kindred',
    name: 'Kindred AI',
    description:
      'Worked on robotic manipulation systems and reinforcement learning pipelines for warehouse automation.',
    techTags: ['Python', 'PyTorch', 'ROS', 'Computer Vision'],
    iconSrc: kindredIcon,
    defaultPosition: { x: -280, y: 160 },
  },
  {
    id: 'ocado',
    name: 'Ocado',
    description:
      'Contributed to robotics and automation software for one of the world\'s most advanced automated grocery warehouses.',
    techTags: ['Python', 'C++', 'ROS', 'Systems Engineering'],
    iconSrc: ocadoIcon,
    defaultPosition: { x: 310, y: 150 },
  },
];

export const projects: Project[] = [
  {
    id: 'maze-traveller',
    title: 'Maze Traveller',
    description:
      'An autonomous line following robot that traverses through a maze.',
    techTags: ['Arduino', 'Mobile Robots', 'Search & Rescue', 'Prototyping', 'Fabrication'],
    iconSrc: mazeTravellerIcon,
    defaultPosition: { x: -340, y: -130 },
  },
  {
    id: 'handlebar',
    title: 'HandleBar',
    description:
      'A stroke rehabilitation device that maps rehabilitative exercises to phone controls via Arduino sensors and a custom Android app.',
    techTags: ['Arduino', 'Android', 'SolidWorks', 'Fusion 360', '3D Printing', 'Interaction Design'],
    iconSrc: handlebarIcon,
    defaultPosition: { x: 0, y: -200 },
  },
  {
    id: 'ble-search',
    title: 'BLE Search',
    description:
      'Undergraduate thesis: an Indoor Positioning System using BLE-tagged wristbands and Raspberry Pi to localize elderly patrons for robot path planning in a long-term care facility.',
    techTags: ['Python', 'BLE', 'Raspberry Pi', 'Indoor Positioning', 'Signal Processing'],
    iconSrc: bleSearchIcon,
    defaultPosition: { x: 330, y: -120 },
  },
  {
    id: 'cpap-system',
    title: 'Exhale',
    description:
      'Capstone project redesigning a CPAP device for treating Sleep Apnea with a streamlined, user-friendly form factor to improve patient compliance.',
    techTags: ['SolidWorks', '3D Printing', 'Rapid Prototyping', 'Biomedical', 'Mechanical Engineering', 'Mechatronics'],
    iconSrc: cpapIcon,
    defaultPosition: { x: -310, y: 140 },
  },
  {
    id: 'gesture-light',
    title: 'Gesture Light',
    description:
      'A gesture controlled mobile robot for visualizing American Sign Language.',
    techTags: ['Mobile Robots', 'Embedded Systems', 'Microcontrollers', 'Sensors', 'Haptics'],
    iconSrc: gestureLightIcon,
    defaultPosition: { x: 50, y: 200 },
  },
  {
    id: 'turtlebot',
    title: 'TurtleBot',
    description:
      'Programmed a TurtleBot to navigate unknown environments, combining a Nearest Neighbour path planner with FLANN-based image recognition to identify and deduplicate cereal box labels.',
    techTags: ['C++', 'ROS', 'Gazebo', 'OpenCV', 'Mapping & Localization', 'Mobile Robotics'],
    iconSrc: turtlebotIcon,
    defaultPosition: { x: 320, y: 160 },
  },
  {
    id: 'momify',
    title: 'Momify',
    description:
      'A voice assistant designed to help new mothers manage their sleep, developed as part of a Human Computer Interaction course at the University of Zurich.',
    techTags: ['UX Design', 'Interaction Design', 'Prototyping', 'Health & Wellness'],
    iconSrc: momifyIcon,
    defaultPosition: { x: -80, y: 220 },
  },
];
