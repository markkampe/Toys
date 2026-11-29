/**
 * pedagogical multiplication with partial products
 *
 * @param {string} multiplier
 * @param {string} multiplicand
 *
 * @return {string} partial and final products
 *	  multiplicand
 *  x multiplier
 *  -------------
 *	  partial sums (sans decimal points)
 *    ...
 *  -------------
 *    product
 */
function multiply(multiplier, multiplicand) {
	// scale the multiplier & multiplicand to integers
	var dp1 = decimal_places(multiplier);
	var str1 = (dp1 == 0) ? multiplier : times_ten(multiplier, dp1);
	var dp2 = decimal_places(multiplicand);
	var str2 = (dp2 == 0) ? multiplicand : times_ten(multiplicand, dp2);
	var m2 = Number(str2);

	// figure out how wide the result might be (based on the integers)
	var width = 1 + str1.length + str2.length;

	// iterate through the multiplier digits from right-to-left
	partials = "";			// string of partial products
	var sum = 0;			// accumulated sum of partial products
	var powerOfTen = 1;		// value of current digit
	digits = str1.length;	// digits in (integer) multiplier
	for( let i = 0; i < digits; i++ ) {
		// compute the partial product for this digit
		var digit_val = str1[digits - (i+1)];
		var this_prod = Number(digit_val) * m2;
		// add this partial product to the output
		if (this_prod > 0 || i < digits - 1) {
			// indent left based on which digit of multiplier
			var this_prod_s = String(this_prod);
			this_prod_s += " ".repeat(i);
			partials += this_prod_s.padStart(width+2);
			partials += "   (" + digit_val + " x " + str2 + ")\n";
		}
		sum += this_prod * powerOfTen;
		powerOfTen *= 10;
	}
	// replace the decimal point we stripped off
	if (dp1 + dp2 > 0)
		result = divBy_ten(String(sum), dp1 + dp2 );
	else
		result = String(sum);

	// check our result with a (not-so-good) floating point multiplication
	var val1 = Number(multiplier);
	var val2 = Number(multiplicand);
	sb = val1 * val2;
	if (dp1 + dp2 > 0)		// round result to correct # of decimal places
		sb = sb.toFixed(dp1 + dp2);
	var ok = "\n";
	if (Number(result) != sb)
		ok = "    (should be " + String(sb) + ")\n";

	// output the original problem
	var output = "";
	output += " " + multiplicand.padStart(width) + "\n";
	output += "x" + multiplier.padStart(width) + "\n";
	output += "-".repeat(width+1) + "\n";
	// the partial products
	output += partials;
	// output the integer sum of partial products
	output += "-".repeat(width+1) + "\n";
	output += " " + String(sum).padStart(width);
	if (dp1 + dp2 > 0) {
		// re-introducing the decimal point in the final product
		output += "    (w/" + String(dp2) + "+" + String(dp1) + 
				  " decimal places)\n";
		output += result.padStart(width+1) + ok;
	} else
		output += "\n";

	return output;
}
