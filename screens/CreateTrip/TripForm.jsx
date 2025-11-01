import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useForm, Controller } from "react-hook-form";
import DropDownPicker from "react-native-dropdown-picker";

const TripForm = () => {
  const { control, handleSubmit, formState: { errors } } = useForm();

  // Dropdown states
  const [destinationOpen, setDestinationOpen] = useState(false);
  const [destinationValue, setDestinationValue] = useState(null);
  const [destinationItems, setDestinationItems] = useState([
    { label: "Tokyo", value: "Tokyo" },
    { label: "Paris", value: "Paris" },
    { label: "New York", value: "New York" },
  ]);

  const [budgetOpen, setBudgetOpen] = useState(false);
  const [budgetValue, setBudgetValue] = useState(null);
  const [budgetItems, setBudgetItems] = useState([
    { label: "$500 - $1000", value: "500-1000" },
    { label: "$1000 - $3000", value: "1000-3000" },
    { label: "$3000+", value: "3000+" },
  ]);

  const [accommodationOpen, setAccommodationOpen] = useState(false);
  const [accommodationValue, setAccommodationValue] = useState(null);
  const [accommodationItems, setAccommodationItems] = useState([
    { label: "Hotel", value: "Hotel" },
    { label: "Hostel", value: "Hostel" },
    { label: "Apartment", value: "Apartment" },
    { label: "Resort", value: "Resort" },
  ]);

  const onSubmit = (data) => {
    console.log("Form Data: ", {
      ...data,
      destination: destinationValue,
      budget: budgetValue,
      accommodation: accommodationValue,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Create Your Trip</Text>

      {/* Trip Title */}
      <Text style={styles.label}>Trip Title *</Text>
      <Controller
        control={control}
        rules={{ required: "Trip Title is required" }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.title && styles.errorInput]}
            placeholder="e.g., Adventure in Tokyo"
            value={value}
            onChangeText={onChange}
          />
        )}
        name="title"
      />
      {errors.title && <Text style={styles.errorText}>{errors.title.message}</Text>}

      {/* Destination */}
      <Text style={styles.label}>Destination *</Text>
      <DropDownPicker
        open={destinationOpen}
        value={destinationValue}
        items={destinationItems}
        setOpen={setDestinationOpen}
        setValue={setDestinationValue}
        setItems={setDestinationItems}
        placeholder="Search for a destination"
        style={styles.dropdown}
        dropDownContainerStyle={styles.dropdownContainer}
      />
      {!destinationValue && <Text style={styles.errorText}>Destination is required</Text>}

      {/* Start Date */}
      <Text style={styles.label}>Start Date *</Text>
      <Controller
        control={control}
        rules={{ required: "Start Date is required" }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.startDate && styles.errorInput]}
            placeholder="YYYY-MM-DD"
            value={value}
            onChangeText={onChange}
          />
        )}
        name="startDate"
      />
      {errors.startDate && <Text style={styles.errorText}>{errors.startDate.message}</Text>}

      {/* End Date */}
      <Text style={styles.label}>End Date *</Text>
      <Controller
        control={control}
        rules={{ required: "End Date is required" }}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={[styles.input, errors.endDate && styles.errorInput]}
            placeholder="YYYY-MM-DD"
            value={value}
            onChangeText={onChange}
          />
        )}
        name="endDate"
      />
      {errors.endDate && <Text style={styles.errorText}>{errors.endDate.message}</Text>}

      {/* Budget */}
      <Text style={styles.label}>Budget Range *</Text>
      <DropDownPicker
        open={budgetOpen}
        value={budgetValue}
        items={budgetItems}
        setOpen={setBudgetOpen}
        setValue={setBudgetValue}
        setItems={setBudgetItems}
        placeholder="Select your budget"
        style={styles.dropdown}
        dropDownContainerStyle={styles.dropdownContainer}
      />
      {!budgetValue && <Text style={styles.errorText}>Budget is required</Text>}

      {/* Accommodation */}
      <Text style={styles.label}>Accommodation Type *</Text>
      <DropDownPicker
        open={accommodationOpen}
        value={accommodationValue}
        items={accommodationItems}
        setOpen={setAccommodationOpen}
        setValue={setAccommodationValue}
        setItems={setAccommodationItems}
        placeholder="Preferred accommodation"
        style={styles.dropdown}
        dropDownContainerStyle={styles.dropdownContainer}
      />
      {!accommodationValue && <Text style={styles.errorText}>Accommodation is required</Text>}

      {/* Trip Description */}
      <Text style={styles.label}>Trip Description (Optional)</Text>
      <Controller
        control={control}
        render={({ field: { onChange, value } }) => (
          <TextInput
            style={styles.textArea}
            placeholder="Tell us more about your trip..."
            value={value}
            onChangeText={onChange}
            multiline
            numberOfLines={4}
          />
        )}
        name="description"
      />

      {/* Next Button */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default TripForm;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#F9FAFB",
    flexGrow: 1,
    marginBottom:90
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#111827",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 5,
    color: "#374151",
  },
  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  textArea: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
    minHeight: 100,
  },
  dropdown: {
    borderRadius: 8,
    borderColor: "#D1D5DB",
    marginBottom: 5,
  },
  dropdownContainer: {
    borderColor: "#D1D5DB",
  },
  button: {
    marginTop: 30,
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  errorText: {
    color: "red",
    fontSize: 13,
    marginTop: 2,
  },
  errorInput: {
    borderColor: "red",
  },
});
