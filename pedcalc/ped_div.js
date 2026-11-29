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
	const comments_sep = 4;		// min distance from #s to comments
	const comments_col = num1.length + comments_sep;

	// figure out how much room we should leave for the quotient
	const dp_numerator = decimal_places(num1);
	const dp_denominator = decimal_places(num2);
	const extra_digits = 1 + dp_numerator - dp_denominator;

	// rescale the dividend for a integer divisor
	if (dp_denominator == 0) {	// divisor is already an integer
		dividend = num1;
		divisor = num2;
	} else {	// this does not affect the quotient
		dividend = times_ten(num1, dp_denominator);
		divisor = times_ten(num2, dp_denominator);
	}
	
	// do the long division, one dividend digit at a time
	var quotient = "";		// quotient (string) so far
	var bringdown = "";		// current (string) remainder + bring-down
	var computations = "";	// text for accumulated computations
	for( let i = 0; i < dividend.length; i++ ) {
		var digit = dividend[i];
		if (digit == '.') {		// ignore decimal points in dividend
			quotient += '.';
			continue;
		}
		let cur_width = indent + i + 1;	// indent/width for this digit

		// 1. bring the next digit down into our bringdown string
		bringdown = bringdown + digit;
		computations += bringdown.padStart(cur_width) + "\n";

		// 2. how many times does divisor go into this
		let next_digit = Math.trunc(Number(bringdown) / Number(divisor));
		quotient += String(next_digit);

		// 3. calculate the product
		let product = Number(divisor) * Number(next_digit);
		let padding = ' '.repeat(comments_col - i);
		computations += ("-" + String(product)).padStart(cur_width);
		computations += padding + "... (" + next_digit + 
						" x " + divisor + ")\n";
		var dashes = "-".repeat(bringdown.length + 1);
		computations += dashes.padStart(cur_width) + "\n";
		
		// 4. calculate the new remainder
		var remainder = Number(bringdown) - product;
		bringdown = String(remainder);
	}
	computations += bringdown.padStart(indent + dividend.length);
	computations += " ".repeat(comments_sep) + " ... remainder\n";

	// check the correctness of our result (rounded to appt precision)
	var ok = "\n";
	var sb = Number(num1)/Number(num2);
	dp = decimal_places(quotient);
	if (dp > 0)
		sb = sb.toFixed(dp);
	if (sb != Number(quotient))
		ok = "   (should be " + String(sb) + ")\n";

	/*
	 * generate the output
	 *			  quotient
	 *          ___________
	 *   divsor ) dividend
	 */
	output = "";
	output += ' '.repeat(indent) + no_leading_zeroes(quotient) + ok;
	output += ' '.repeat(num2.length + 1) +
			  '_'.repeat(obleus.length + num1.length + extra_digits) +
			  "\n";
	output += num2 + obleus + num1 + "\n";
	/*
	 *		  bringdown
	 *		- digit * divisor
	 *		-----------------
	 *		  difference
	 */
	output += computations;
	return output;
}

