import AntDesign from '@expo/vector-icons/AntDesign';
import { TouchableOpacity, View, Text, Modal, TouchableWithoutFeedback, ScrollView, Dimensions } from "react-native";
import { useState } from "react";
import styles from './Dropdown.styles';
import { COLORS } from '@/constants/Colors';

type DropdownProps = {
    list: string[];
    setStateVariable: (item: string) => void;
    stateVariable?: string;
    placeHolder?: string;
    modalAnimation?: "slide" | "fade" | "none";
};

const Dropdown = ({
    list = [],
    setStateVariable,
    stateVariable = "",
    placeHolder = "Select an option",
    modalAnimation = "fade",
}: DropdownProps) => {
    const [showModal, setShowModal] = useState(false);

    const handleClick = () => setShowModal(true);

    const handleSelect = (item: string) => {
        setStateVariable(item);
        setShowModal(false);
    };

    const { height: screenHeight } = Dimensions.get("window");

    const ListElement = ({ item, onSelect }: { item: string; onSelect: () => void }) => {
        return (
            <TouchableOpacity onPress={onSelect} style={styles.listElement}>
                <Text style={styles.listElementText}>{item}</Text>
            </TouchableOpacity>
        );
    };

    const ModalList = ({ list }: { list: string[] }) => (
        <ScrollView 
            style={{ maxHeight: screenHeight * 0.6 }} 
            showsVerticalScrollIndicator={false}
        >
                {list.map((item, index) => (
                    <ListElement key={index} item={item} onSelect={() => handleSelect(item)} />
                ))}
        </ScrollView>
    );

    return (
        <View style={styles.container}>
            {showModal && (
                <Modal transparent={true} animationType={modalAnimation}>
                    <TouchableWithoutFeedback onPress={() => setShowModal(false)}>
                        <View style={styles.overlay}>
                            <View style={styles.modalContainer}>
                                <ModalList list={list} />
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                </Modal>
            )}
            <TouchableOpacity
                onPress={handleClick}
                style={styles.dropdownButton}
                accessibilityLabel="Open dropdown"
                accessibilityRole="button"
            >
                <Text style={stateVariable === "" ? styles.dropdownText : styles.dropdownSelectedText}>
                    {stateVariable || placeHolder}
                </Text>
                <AntDesign name="down" size={19} color={COLORS.darkBlue} />
            </TouchableOpacity>
        </View>
    );    
};

export default Dropdown;