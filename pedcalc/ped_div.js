/**
 * pedagogical long-division
 *
 * @param {string} dividend
 * @param {string} divisor
 *
 * @return {string} including all bring-downs and subtractions
 *
 *            quotient
 *          ------------
 *	divisor ) dividend
 *			  d
 *			 -x
 *			 --
 *			 ...
 */
function divide(num1, num2) {

	// get the values and the number of decimal places
	if (Number(num2) == 0)
		return("ERROR: divide by zero\n");

	// figure out where the obleus, dividend, and quotient will start
	const obleus = " ) ";
	const indent = num2.length + obleus.length;
	const right_column = num1.length + 4;		// past final bring-down

	// figure out how wide the quotient might be
	const dp_numerator = decimal_places(num1);
	const dp_denominator = decimal_places(num2);
	const extra_digits = (dp_numerator > dp_denominator) ? 1 :
				   1 + dp_numerator - dp_denominator;

	// rescale the dividend for a integer divisor
	if (dp_denominator > 0) {
		dividend = times_ten(num1, dp_denominator);
		divisor = times_ten(num2, dp_denominator);
	} else {
		dividend = num1;
		divisor = num2;
	}
	console.log("using " + dividend + " / " + divisor + "\n");	// DEBUG
	
	// do the division
	var quotient_str = "";		// quotient (string) so far
	var bringdown = 0;			// current (number) remainder + bring-down
	var bringdown_str = "";		// current (string) remainder + bring-down
	var computations = "";		// text for accumulated computations
	var cur_width = 0;			// extra space for comments

	for( let i = 0; i < dividend.length; i++ ) {
		var digit = dividend[i];
		if (digit == '.') {		// ignore decimal points in dividend
			quotient_str += '.';
			continue;
		}
		cur_width = indent + i + 1;	// indent/width for this digit

		// 1. bring the next digit down into our bringdown string
		if (i > 0 && bringdown == 0)
			bringdown = Number(digit);
		else
			bringdown = (bringdown * 10) + Number(digit);
		bringdown_str = bringdown_str + digit;
		computations += bringdown_str.padStart(cur_width) + "\n";

		// 2. how many times does divisor go into this
		var current_quotient_digit = Math.trunc(bringdown / Number(divisor));
		quotient_str += String(current_quotient_digit);

		// 3. calculate the product
		var product = Number(divisor) * Number(current_quotient_digit);
		var padding = ' '.repeat(right_column - i);
		computations += ("-" + String(product)).padStart(cur_width);
		computations += padding + "... (" + current_quotient_digit + 
						" x " + divisor + ")\n";
		
		// 4. calculate the new remainder
		var dashes = "-".repeat(bringdown_str.length + 1);
		computations += dashes.padStart(cur_width) + "\n";
		var remainder = bringdown - product;
		bringdown = remainder;
		bringdown_str = String(remainder);
	}
	computations += bringdown_str.padStart(indent + dividend.length);
	computations += " ".repeat(4) + " ... remainder\n";

	// check the correctness of our result
	var ok = "\n";
	var sb = Number(num1)/Number(num2);
	dp = decimal_places(quotient_str);
	if (dp > 0)
		sb = sb.toFixed(dp);
	if (sb != Number(quotient_str))
		ok = "   (should be " + String(sb) + ")\n";

	// generate the output
	output = "";
	output += ' '.repeat(indent) + no_leading_zeroes(quotient_str) + ok;
	output += ' '.repeat(num2.length+ 1) +
			  '_'.repeat(obleus.length + num1.length + extra_digits) +
			  "\n";
	output += num2 + obleus + num1 + "\n";
	output += computations;
	return output;
}

