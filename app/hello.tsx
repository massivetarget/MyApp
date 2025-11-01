import React, { useState } from 'react'; // import React and the useState hook
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'; // import core React Native components

const HelloWorld = () => { // component function declaration
    const [inputValue, setInputValue] = useState(''); // state: current text in the input field

        const [resultDisplay, setResultDisplay] = useState<string | null>(null); // state: text shown in the Result area

        /* Helper: normalizeNumber

         * Purpose: take messy user input and extract a usable numeric value.
         * - Accepts inputs like "12", "1,5", "$7", or "value: 3" and returns
         *   the first numeric token found.
         * - Returns an object with:
         *   - ok: whether a finite number was parsed
         *   - empty: whether the input was empty (no characters)
         *   - value: the numeric value (or 0/NaN depending on result)
         *   - raw: the raw matched numeric string

         * Purpose: take messy user input and extract a usable numeric value. */
    
        const normalizeNumber = (raw: string) => {
            // Replace commas with dots so "1,5" becomes "1.5", then trim spaces
            const str = (raw ?? '').replace(/,/g, '.').trim(); // normalize decimal separator and trim
            if (str === '') return { ok: false, empty: true, value: 0, raw: str }; // empty input case
            // Find the first sequence that looks like a number (e.g. "-12.34")
            const match = str.match(/-?\d+(?:\.\d+)?/); // regex to find number-like token
            if (!match) return { ok: false, empty: false, value: NaN, raw: str }; // no number found
            const num = Number(match[0]); // convert the matched token to a JS number
            return { ok: Number.isFinite(num), empty: false, value: num, raw: match[0] }; // return parsing result
        };

        /* Handler: handleMultiply
        * Steps:
         * 1. Normalize and parse the input using normalizeNumber.
         * 2. If input is empty -> show an em dash '—'.
         * 3. If input is not a valid number -> show 'Invalid number'.
         * 4. Multiply the numeric value by 3, format it nicely, then
         *    show the result and also update the input so the user sees the new value.
         *  - Parse the input, validate it, multiply by 3, format the result. */
        const handleMultiply = () => {
            const parsedResult = normalizeNumber(inputValue); // get parsed number info
            if (parsedResult.empty) {
                setResultDisplay('—'); // show dash for empty input
                return; // stop early
            }
            if (!parsedResult.ok) {
                setResultDisplay('Invalid number'); // show error for bad input
                return; // stop early
            }
            const multiplied = parsedResult.value * 3; // perform multiplication
            // Small helper to avoid long floating-point artifacts like 0.30000000000000004
            const formatNumber = (n: number) => {
                if (Number.isInteger(n)) return String(n); // return integers as-is
                return parseFloat(n.toFixed(6)).toString(); // limit decimals and trim trailing zeros
            };
            const asString = formatNumber(multiplied); // formatted string result
            // Debug logging (safe to remove for production)
            console.log('Multiply:', { inputValue, parsedResult, multiplied, asString }); // helpful during debugging
            // Show the result and keep input in sync so the UI is clear to the user
            setResultDisplay(asString); // update result label
            setInputValue(asString); // write result back to input so user sees it
        };

        /* Handler: handleAdd12
         *  - Read the current input (or treat it as 0), add 12, and update the field. */
        const handleAdd12 = () => {
            const parsedResult = normalizeNumber(inputValue); // parse current input
            const base = parsedResult.ok ? parsedResult.value : 0; // fallback to 0 if invalid
            const newValue = base + 12; // add 12
            const asString = Number.isInteger(newValue) ? String(newValue) : parseFloat(newValue.toFixed(6)).toString(); // format
            setInputValue(asString); // update the input with new value
            // Clear any previous multiply result to avoid confusion
            setResultDisplay(null); // clear result label
        };

    return (
        <View style={styles.container}> {/* top-level container that centers children */}
            <Text style={styles.text}>Hello, World!==================</Text> {/* title text */}

            {/*
              TextInput: a controlled input. We pass `value` and `onChangeText`
              so React state keeps the input value in sync with the UI.
            */}
            <TextInput
                style={styles.input} // input field styling
                placeholder="Enter a number" // hint text when empty
                placeholderTextColor="#8a8a8a" // color for the placeholder
                value={inputValue} // controlled value from state
                onChangeText={setInputValue} // update state when user types
                keyboardType="numeric" // show numeric keyboard on mobile
                returnKeyType="done" // keyboard return key label
                selectionColor="#007AFF" // color of text selection caret
                autoCorrect={false} // disable auto-correct for numbers
            /> {/* end input */}

            {/* Buttons: +12 adds twelve to the input; Multiply ×3 multiplies the input */}
            <View style={styles.buttonRow}> {/* row container for buttons */}
                <TouchableOpacity style={[styles.button, styles.addButton]} onPress={handleAdd12}> {/* +12 button */}
                    <Text style={styles.buttonText}>+12</Text> {/* button label */}
                </TouchableOpacity>

                <TouchableOpacity style={styles.button} onPress={handleMultiply}> {/* multiply button */}
                    <Text style={styles.buttonText}>Multiply ×3</Text> {/* button label */}
                </TouchableOpacity>
            </View> {/* end button row */}

            {/* A small helper display to show the current value stored in the input */}
            <Text style={styles.currentValue}>Value: {inputValue === '' ? '—' : inputValue}</Text> {/* shows input value */}

            {/* Result area: shows the outcome of the last multiplication */}
            <Text style={styles.resultLabel}>Result:</Text> {/* result label */}
            <Text style={styles.result}>{resultDisplay ?? '—'}</Text> {/* result value or dash */}
        </View>
    );
};

const styles = StyleSheet.create({
    // Main container that centers everything vertically and horizontally
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },
    // Large title text at the top of the screen
    text: {
        fontSize: 84,
        marginBottom: 16,
    },
    // Style for the small numeric input field
    input: {
        height: 50, // vertical size of the input box
        borderColor: 'gray', // border color around the input
        borderWidth: 1, // border thickness
        width: 160, // fixed width so the input stays compact
        paddingHorizontal: 8, // inner horizontal padding
        marginBottom: 12, // space below the input
        borderRadius: 6, // rounded corners
        color: '#0b0b0b', // text color inside the input
        fontSize: 16, // text size inside the input
        backgroundColor: '#ffffff', // input background color for contrast
    },
    // Label that precedes the result value
    resultLabel: {
        marginTop: 8,
        fontSize: 16,
        color: '#444',
    },
    // Result value style (larger and bolder so it's easy to read)
    result: {
        marginTop: 4,
        fontSize: 20,
        fontWeight: '600',
    },
    // Primary button style used for both the +12 and multiply buttons
    button: {
        marginTop: 8,
        backgroundColor: '#007AFF', // blue background for primary actions
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 6,
    },
    // Modifier style for the +12 button (green to indicate addition)
    addButton: {
        backgroundColor: '#34C759',
        marginRight: 8, // small gap between buttons
    },
    // Layout for the two buttons side-by-side
    buttonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    // Small helper text that shows the current raw input value
    currentValue: {
        marginTop: 8,
        fontSize: 16,
        color: '#222',
    },
    // Text inside the buttons
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default HelloWorld;
