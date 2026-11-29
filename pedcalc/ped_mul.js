/**
 * pedagogical multiplication with partial products
 *
 * @param {string} multiplier
 * @param {string} multiplicand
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
	// how many decimal paces in the product
	dp = decimal_places(multiplier) + decimal_places(multiplicand);

	// figure out the values and their widths
	var len1 = multiplier.length;
	var len2 = multiplicand.length;
	var width = 1 + len1 + len2;

	// scale the multiplier & multiplicand to integers
	var dp1 = decimal_places(multiplier);
	str1 = (dp == 0) ? multiplier : times_ten(multiplier, dp1);
	len1 = str1.length;		// it may have just gotten shorter
	var dp2 = decimal_places(multiplicand);
	str2 = (dp == 0) ? multiplicand : times_ten(multiplicand, dp2);
	var m2 = Number(str2);

	// iterate through the multiplier digits from right-to-left
	partials = "";
	var calculated = 0;
	for( let i = 0; i < len1; i++ ) {
		// compute the partial product for this digit
		var digit_val = str1[len1 - (i+1)];
		var this_prod = Number(digit_val) * m2;
		// add this partial product to the output
		if (this_prod > 0 || i < len1 - 1) {
			// indent left based on which multiplier digit
			var this_prod_s = String(this_prod);
			this_prod_s += " ".repeat(i);
			partials += this_prod_s.padStart(width+2);
			partials += "   (" + digit_val + " x " + str2 + ")\n";
		}
		calculated += this_prod * (10**i);
	}
	// replace the decimal place we stripped off
	if (dp1 + dp2 > 0)
		result = divBy_ten(String(calculated), dp1 + dp2 );
	else
		result = String(calculated);

	// check whether or not our answer is correct
	var val1 = Number(multiplier);
	var val2 = Number(multiplicand);
	sb = val1 * val2;
	if (dp1 + dp2 > 0)
		sb = sb.toFixed(dp1 + dp2);
	var ok = "\n";
	if (Number(result) != sb) {
		// error may be due to binary floating point
		const places = decimal_places(calculated);
		if (places > 0)
			sb = sb.toFixed(places);
		ok = "    (should be " + String(sb) + ")\n";
	}

	// the original problem
	var output = "";
	output += " " + multiplicand.padStart(width) + "\n";
	output += "x" + multiplier.padStart(width) + "\n";
	output += "-".repeat(width+1) + "\n";
	// the partial products
	output += partials;
	// the integer sum of partial products
	output += "-".repeat(width+1) + "\n";
	output += " " + String(calculated).padStart(width);
	if (dp1 + dp2 > 0) {
		// re-introducing the decimal point
		output += "    (w/" + String(dp2) + "+" + String(dp1) + 
				  " decimal places)\n";
		output += result.padStart(width+1) + ok;
	} else
		output += "\n";

	return output;
}

