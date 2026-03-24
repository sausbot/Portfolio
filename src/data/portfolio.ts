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
      'Autonomous robot navigation through unknown mazes using sensor fusion and path planning algorithms.',
    techTags: ['Python', 'ROS', 'SLAM', 'A*'],
    iconSrc: mazeTravellerIcon,
    defaultPosition: { x: -340, y: -130 },
  },
  {
    id: 'handlebar',
    title: 'HandleBar',
    description:
      'Smart handlebar system for bicycles with integrated sensors for navigation and safety feedback.',
    techTags: ['C++', 'Arduino', 'Sensors', 'Embedded'],
    iconSrc: handlebarIcon,
    defaultPosition: { x: 0, y: -200 },
  },
  {
    id: 'ble-search',
    title: 'BLE Search',
    description:
      'Bluetooth Low Energy scanning and localization tool for indoor positioning and asset tracking.',
    techTags: ['Python', 'BLE', 'Signal Processing'],
    iconSrc: bleSearchIcon,
    defaultPosition: { x: 330, y: -120 },
  },
  {
    id: 'cpap-system',
    title: 'CPAP System',
    description:
      'Low-cost CPAP device designed for resource-limited settings with real-time pressure monitoring.',
    techTags: ['C', 'Embedded', 'Medical Devices', 'Hardware'],
    iconSrc: cpapIcon,
    defaultPosition: { x: -310, y: 140 },
  },
  {
    id: 'gesture-light',
    title: 'Gesture Light',
    description:
      'Gesture-controlled lighting system using computer vision to detect hand poses in real time.',
    techTags: ['Python', 'OpenCV', 'MediaPipe', 'Raspberry Pi'],
    iconSrc: gestureLightIcon,
    defaultPosition: { x: 50, y: 200 },
  },
  {
    id: 'turtlebot',
    title: 'TurtleBot',
    description:
      'Autonomous navigation and obstacle avoidance implementation on a TurtleBot platform using ROS.',
    techTags: ['Python', 'ROS', 'Gazebo', 'Lidar'],
    iconSrc: turtlebotIcon,
    defaultPosition: { x: 320, y: 160 },
  },
];
