export interface ProjectChallenge {
  num: string;
  title: string;
  category: 'Digital I/O' | 'Analog & PWM' | 'Display' | 'Audio' | 'Actuator' | 'Sensors';
  components: string;
  behavior: string;
}

export interface LabProject {
  id: string;
  year: string;
  category: string;
  techTag: string;
  title: string;
  subtitle: string;
  lead: string;
  photos: { src: string; caption: string; alt: string; isCertificate?: boolean }[];
  info: { label: string; value: string }[];
  challengesTitle: string;
  challengesNote: string;
  challenges: ProjectChallenge[];
  outcomes: { title: string; desc: string }[];
  background: string;
  externalLink?: { label: string; href: string };
}

export const labProjects: LabProject[] = [
  {
    id: 'ieee-sscs-esp32-proficiency',
    year: '2025 / 2026',
    category: 'Embedded Systems',
    techTag: 'ESP32 · IEEE SSCS',
    title: 'IEEE SSCS Micro-Controller Proficiency Program',
    subtitle:
      'ESP32 Hardware–Software Interfacing & 10-Challenge Demonstration Track for MCL B304 Assistants',
    lead: 'As part of technical competency development in Room B-304, MCL laboratory assistants complete the IEEE Solid-State Circuits Society (SSCS) Arduino Contest Micro-Controller Proficiency Program. Assistants assemble, program, demonstrate, and upload video documentation for 10 out of 16 hands-on tutorial challenges — adapting the original Arduino circuits and firmware onto the ESP32 microcontroller platform to earn official IEEE SSCS certification.',
    photos: [
      {
        src: '/images/projects/ieee-esp32-pot-ledbar.jpg',
        caption: 'ESP32 Prototype · Challenge 04 (Potentiometer LED Bar)',
        alt: 'ESP32 breadboard prototype demonstrating potentiometer-controlled 5-LED bar graph',
      },
      {
        src: '/images/projects/ieee-esp32-button-led.jpg',
        caption: 'ESP32 Prototype · Challenge 02 (Push-Button Blink Control)',
        alt: 'ESP32 breadboard prototype demonstrating push-button LED blink speed control',
      },
      {
        src: '/images/projects/ieee-sscs-certificate.jpg',
        caption: 'Official IEEE SSCS Certificate of Proficiency',
        alt: 'IEEE Solid-State Circuits Society Certificate of Proficiency for completing the Micro-Controller Proficiency Program',
        isCertificate: true,
      },
    ],
    info: [
      { label: 'Program', value: 'IEEE SSCS Micro-Controller Proficiency Program' },
      { label: 'Hardware Platform', value: 'ESP32 DevKit (adapted from Arduino Uno)' },
      { label: 'Completion Track', value: '10 of 16 Tutorials Demonstrated & Uploaded' },
      { label: 'Certification', value: 'Certificate of Proficiency · IEEE SSCS' },
    ],
    challengesTitle: '10 Demonstrated ESP32 Challenges',
    challengesNote:
      'Selected 10 out of 16 official IEEE SSCS tutorial modules, re-engineered and verified on ESP32 hardware.',
    challenges: [
      {
        num: 'CH 01',
        title: 'Alternating LEDs',
        category: 'Digital I/O',
        components: '3× LEDs · Resistors',
        behavior: 'Sequential digital output logic that toggles multiple LEDs to light up alternately.',
      },
      {
        num: 'CH 02',
        title: 'Push-Button Blink Speed',
        category: 'Digital I/O',
        components: 'Push Button · LED',
        behavior: 'Blinks the LED slowly when the button is released and switches to rapid blinking while pressed.',
      },
      {
        num: 'CH 04',
        title: 'Potentiometer LED Bar Indicator',
        category: 'Analog & PWM',
        components: 'Potentiometer · 5× LEDs',
        behavior: 'Reads analog voltage via ESP32 ADC so rotating the potentiometer progressively lights up more LEDs.',
      },
      {
        num: 'CH 05',
        title: 'PWM LED Brightness Dimmer',
        category: 'Analog & PWM',
        components: 'Potentiometer · LED',
        behavior: 'Maps potentiometer input to PWM output for smooth, continuous LED brightness adjustment.',
      },
      {
        num: 'CH 08',
        title: '7-Segment Counter with Reset',
        category: 'Display',
        components: '7-Segment Display · Push Button',
        behavior: 'Continuously counts digits from 0 to 9 on a 7-segment display; pressing the button resets the counter to 0.',
      },
      {
        num: 'CH 09',
        title: '16×2 LCD Stopwatch',
        category: 'Display',
        components: '16×2 LCD · Potentiometer · Button',
        behavior: 'Displays a live stopwatch counter with potentiometer display adjustment and a push-button reset to 0.',
      },
      {
        num: 'CH 10',
        title: 'Dual-Potentiometer Audio Buzzer',
        category: 'Audio',
        components: 'Buzzer · 2× Potentiometers',
        behavior: 'Generates interactive audio tones where Potentiometer 1 controls volume and Potentiometer 2 controls pitch.',
      },
      {
        num: 'CH 11',
        title: 'Keypad & Servo Smart Lock',
        category: 'Actuator',
        components: '4×4 Matrix Keypad · Servo Motor',
        behavior: 'Verifies entered PIN codes — a valid PIN rotates the servo left (unlock), while a wrong PIN rotates it right (lock).',
      },
      {
        num: 'CH 12',
        title: 'Light-Activated Auto LED',
        category: 'Sensors',
        components: 'LDR Light Sensor · LED',
        behavior: 'Automatically turns the LED off under ambient light and turns it on when the sensor is shielded from light.',
      },
      {
        num: 'CH 13',
        title: 'Heat-Triggered Auto Fan',
        category: 'Sensors',
        components: 'DHT11 Sensor · DC Motor Fan',
        behavior: 'Monitors ambient temperature and automatically spins the cooling fan whenever elevated heat is detected.',
      },
    ],
    outcomes: [
      {
        title: 'ESP32 Hardware–Software Mastery',
        desc: 'Porting the Arduino tutorial suite to ESP32 built practical fluency with 3.3V logic, GPIO, ADC, PWM, displays, sensors, and actuators.',
      },
      {
        title: 'Verified Prototype Documentation',
        desc: 'Every assistant wired, tested, recorded, and submitted working video demonstrations of 10 challenges for IEEE SSCS evaluation.',
      },
      {
        title: 'IEEE SSCS Recognition',
        desc: 'Completing the track awards the official Certificate of Proficiency recognized by the IEEE Solid-State Circuits Society.',
      },
    ],
    background:
      'The IEEE SSCS Arduino Contest provides 16 bite-sized tutorials designed to build foundational embedded systems proficiency. At MCL B304, assistants adopt this curriculum as a structured lab project — swapping the Arduino board for the ESP32 used across our IoT and wireless communication research.',
    externalLink: {
      label: 'View IEEE SSCS Official Tutorials',
      href: 'https://arduino-contest.sscs.ieee.org/tutorials',
    },
  },
];
