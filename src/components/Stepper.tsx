import React from 'react';

interface Step {
  title: string;
  content: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div>
      <div className="flex">
        {steps.map((step, index) => (
          <div key={index} className="flex-1">
            <div className={`p-4 ${index === currentStep ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
              {step.title}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        {steps[currentStep] && steps[currentStep].content}
      </div>
    </div>
  );
};

export default Stepper;