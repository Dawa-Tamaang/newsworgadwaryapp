export type CategorybInfo = {
    id: string;
    title: string;
    marks: string;
    first: string;
    firstoption: string[];
    second: string;
    secondoption: string[];
  };
  
export const CategorybListInfo: CategorybInfo[] = [
    {
      id: "01",
      title: "1. Figure 8",
      marks: "Marks: 20",
      first: "Cut of Makrs",
      firstoption: ['Touching the boundary line twice',
      ],
      second: "Failure Condition",
      secondoption: ['Touching the boundary line more than twice',
        'If the vechicles tires goes beyond the boundary line',
        'If the "8" is not made in the correct direction',
        'If the vehicle start is off',
        'If the vehicle is reversed instead of going forward',
      ],
    },
    {
      id: "02",
      title: "2. Speedbreakers (Bumps)",
      marks: "Marks: 10",
      first: "Cut of Makrs",
      firstoption: ['If the vehicle start turns off once(-5)'
      ],
      second: "Failure Condition",
      secondoption: ['If the vehicle start turns off more than once',
        
      ],
    },
    {
      id: "03",
      title: "3. U-turn",
      marks: "Marks: 10",
      first: "Cut of Makrs",
      firstoption: ['If you forget to turn on the indicators or sidelights (-10)',
      ],
      second: "Failure Condition",
      secondoption: ['Touching the boundary line',
      ],
    },
    {
      id: "04",
      title: "4. Traffic Lights",
      marks: "Marks: 15",
      first: "Cut of Makrs",
      firstoption: ['Failure to follow traffic light rules (-15)',
      ],
      second: "Failure Condition",
      secondoption: [
      ],
    },
    {
      id: "05",
      title: "5. Garage Parking",
      marks: "Marks: 15",
      first: "Cut of Makrs",
      firstoption: ['Failure to follow traffic light rules(-15)',
      ],
      second: "Failure Condition",
      secondoption: [
      ],
    },
    {
      id: "06",
      title: "6. Ramp",
      marks: "Marks: 20",
      first: "Cut of Makrs",
      firstoption: [
      ],
      second: "Failure Condition",
      secondoption: ['If the vehicle stops beyond the designated line or moves forward without stopping',
        'Vehicles moves back more than 6 inches when moving forward',
        'If the vehicles stops beyond the designated line while going down or continues without stopping',
        'If the vehicle start turns off more than once',
      ],
    },
    {
      id: "07",
      title: "7. Behavioural aspects",
      marks: "Marks: 10",
      first: "Cut of Makrs",
      firstoption: ['If the mirros, tires and brakes of the vehicle are not tested properly before driving(-3)',
        'Driving without a seat belt(-4)',
        'Driving in an uncontrolled manner(-3)',
      ],
      second: "Failure Condition",
      secondoption: [
      ],
    },
  ];
  