import { StyleSheet, Text, View, Button, TextInput, Alert } from 'react-native'
import React, { useRef, useState } from 'react'

const BaiTapApDung = () => {
    const [h, setH] = useState('');
    const [w, setW] = useState('');
    const [result, setResult] = useState<string | null>(null);
    const BMI = (weight: number, height: number) => {
        return weight / (height * height);
    }  
    const [error, setError] = useState<string | null>(null)
    const [suggestion, setSuggestion] = useState<string | null>(null);
    const [resultStyle, setResultStyle] = useState({ container: {}, text: {} });

    const inputHRef = useRef<TextInput>(null);
    const inputWRef = useRef<TextInput>(null);

    const onchange = () => {
        const height = parseFloat(h.replace(',', '.'));
        const weight = parseFloat(w.replace(',', '.'));

        if (isNaN(height) || height <= 0) { 
            setError('⚠️ Vui lòng nhập số hợp lệ cho height');
            inputHRef.current?.focus();
            return;
        }

        if (isNaN(weight) || weight <= 0) { 
            setError('⚠️ Vui lòng nhập số hợp lệ cho weight');
            inputWRef.current?.focus();
            return;
        }

        if (height > 3) {
            setError('⚠️ Chieu cao duoi 3m')
            inputHRef.current?.focus();
            return;
        }
        if (weight > 500) {
            setError('⚠️ Can nang phai duoi 500kg')
            inputWRef.current?.focus();
            return;
        }

        setError(null);

        const bmi = BMI(weight, height);
        const bmiFormatted = bmi.toFixed(2);
        const minIdealWeight = (18.5 * height * height).toFixed(1);
        const maxIdealWeight = (24.9 * height * height).toFixed(1);
        const idealRangeText = `(Cân nặng lý tưởng của bạn: ${minIdealWeight}kg - ${maxIdealWeight}kg)`;

        let resultText = '';
        let suggestionText = '';
        let dynamicStyle = { container: {}, text: {} };

        if (bmi < 18.5) {
            resultText = `BMI: ${bmiFormatted} (Underweight)`; 
            suggestionText = `Bạn cần kế hoạch tang cân. ${idealRangeText}`;
            dynamicStyle = { container: styles.underweightBG, text: styles.lightText };
        } else if (bmi >= 18.5 && bmi < 25.0) {
            resultText =`BMI: ${bmiFormatted} (Normal weight)`;
            suggestionText = `Bạn co can nang ly tuong. ${idealRangeText}`;
            dynamicStyle = { container: styles.normalBG, text: styles.lightText };
        } else if (bmi >= 25.0 && bmi < 30) {
            resultText = `BMI: ${bmiFormatted} (Overweight)`;   
            suggestionText = `Bạn cần kế hoạch giảm cân. ${idealRangeText}`;
            dynamicStyle = { container: styles.overweightBG, text: styles.lightText };
        } else {
            resultText = `BMI: ${bmiFormatted} (Obese)`;
            suggestionText = `Bạn cần kế hoạch giảm cân nghiem tuc. ${idealRangeText}`;
            dynamicStyle = { container: styles.obeseBG, text: styles.lightText };
        }

        setResult(resultText);
        setSuggestion(suggestionText);
        setResultStyle(dynamicStyle);
    }

    const handleReset = () => {
        setH ('');
        setW ('');
        setResult (null);
        setSuggestion(null);
        setError(null);
        setResultStyle({ container: {}, text: {} });
        inputHRef.current?.focus();
    }

  return (
    <View style={styles.container}>
        <Text style={styles.title}>BMI CALCULATOR</Text>
        <TextInput
            ref={inputHRef}
            placeholder='Nhập chiều cao (m) VD: 1.75'
            keyboardType='numeric'
            value={h}
            onChangeText={setH}
            style={styles.input}
        />

        <TextInput
            ref={inputWRef}
            placeholder='Nhập cân nặng (kg) VD: 68'
            keyboardType='numeric'
            value={w}
            onChangeText={setW}
            style={styles.input}
        />
        <View style={styles.buttonContainer}>
            <View style={styles.buttonWrapper}>
                <Button title='Calculate' onPress={onchange}/> 
            </View>
            <View style={styles.buttonWrapper}>
                <Button title='Reset' onPress={handleReset} color="#e74c3c"/>
            </View>
        </View>
        
        {error && <Text style={styles.errorText}>{error}</Text>}

        {result && (
            <View style={[styles.resultContainer, resultStyle.container]}>
                <Text style={[styles.resultText, resultStyle.text]}>{result}</Text>
                <Text style={[styles.suggestionText, resultStyle.text]}>{suggestion}</Text>
            </View>
        )}
       
    </View>
    )
}

export default BaiTapApDung

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f4f8', 
        padding: 20, 
    },
    title: {
        backgroundColor: '#3498db',
        color: '#fff',
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        paddingVertical: 15,
        borderRadius: 10,
        marginBottom: 20,
        overflow: 'hidden',
    },
    input: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 15,
        paddingVertical: 12,
        fontSize: 16,
        marginVertical: 10,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 15,
    },
    buttonWrapper: {
        flex: 1,
        marginHorizontal: 5,
        borderRadius: 8,
        overflow: 'hidden',
    },
    errorText: {
        color: '#e74c3c', 
        fontSize: 16,
        textAlign: 'center',
        marginTop: 10,
    },
    resultContainer: {
        marginTop: 20,
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
        backgroundColor: '#fff',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        elevation: 4,
    },
    resultText: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    suggestionText: {
        fontSize: 16,
        marginTop: 8,
        textAlign: 'center',
    },

    underweightBG: {
        backgroundColor: '#3498db', 
    },
    normalBG: {
        backgroundColor: '#2ecc71',
    },
    overweightBG: {
        backgroundColor: '#f39c12', 
    },
    obeseBG: {
        backgroundColor: '#e74c3c', 
    },

    lightText: {
        color: '#ffffff',
    },
    darkText: {
        color: '#333333',
    }
})