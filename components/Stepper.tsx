import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Check } from 'lucide-react-native';
import { MotiView } from 'moti';

interface StepperProps {
  currentStep: number;
}

const STEPS = [
  { id: 1, label: 'Service Type' },
  { id: 2, label: 'Addresses' },
  { id: 3, label: 'Package Details' },
  { id: 4, label: 'Select Courier' },
  { id: 5, label: 'Contact Details' },
  { id: 6, label: 'Disclaimer' },
];

export default function Stepper({ currentStep }: StepperProps) {
  const progress = (currentStep / STEPS.length) * 100;

  return (
    <View style={styles.container}>
      {/* Progress Info */}
      <View style={styles.progressHeader}>
        <Text style={styles.stepCount}>Step {currentStep} of {STEPS.length}</Text>
        <Text style={styles.percentText}>{Math.round(progress)}% Complete</Text>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <MotiView
          from={{ width: '0%' }}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'timing', duration: 500 }}
          style={styles.progressBar}
        />
      </View>

      {/* Steps Visualizer */}
      <View style={styles.stepsRow}>
        {STEPS.map((step, index) => {
          const isCompleted = currentStep > step.id;
          const isActive = currentStep === step.id;
          
          return (
            <React.Fragment key={step.id}>
              <View style={styles.stepItem}>
                <View style={[
                  styles.circle,
                  isCompleted && styles.completedCircle,
                  isActive && styles.activeCircle,
                ]}>
                  {isCompleted ? (
                    <Check size={14} color="#052236" strokeWidth={3} />
                  ) : (
                    <Text style={[
                      styles.stepNumber,
                      isActive && styles.activeStepNumber
                    ]}>
                      {step.id}
                    </Text>
                  )}
                </View>
                <View style={[
                  styles.labelContainer,
                  isActive && styles.activeLabelContainer
                ]}>
                  <Text style={[
                    styles.label,
                    isActive && styles.activeLabel
                  ]} numberOfLines={2}>
                    {step.label}
                  </Text>
                </View>
              </View>
              {index < STEPS.length - 1 && (
                <View style={[
                  styles.line,
                  currentStep > step.id && styles.completedLine
                ]} />
              )}
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'rgba(5, 34, 54, 0.95)', // Dark blue background as per image
    borderRadius: 0,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  stepCount: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    fontWeight: '500',
  },
  percentText: {
    color: '#54F6D4',
    fontSize: 12,
    fontWeight: '700',
  },
  progressBarContainer: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    marginBottom: 25,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#54F6D4',
    borderRadius: 3,
  },
  stepsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  stepItem: {
    alignItems: 'center',
    zIndex: 1,
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  activeCircle: {
    borderColor: '#54F6D4',
    borderWidth: 2,
    shadowColor: '#54F6D4',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  completedCircle: {
    backgroundColor: '#54F6D4',
    borderColor: '#54F6D4',
  },
  stepNumber: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    fontWeight: '700',
  },
  activeStepNumber: {
    color: '#54F6D4',
  },
  labelContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    width: 60,
    alignItems: 'center',
  },
  activeLabelContainer: {
    backgroundColor: 'rgba(84, 246, 212, 0.2)',
  },
  label: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 9,
    fontWeight: '600',
    textAlign: 'center',
  },
  activeLabel: {
    color: '#54F6D4',
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginHorizontal: -5,
    marginTop: -25, // Align with circle center
  },
  completedLine: {
    backgroundColor: '#54F6D4',
  },
});
