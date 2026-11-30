import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'src/_data/tools.json'), 'utf8')).tools;
const physics = registry.filter((tool) => tool.category === 'Physics');
const bySlug = new Map(physics.map((tool) => [tool.slug, tool]));
const toolpages = Object.fromEntries(physics.map((tool) => [
  tool.slug,
  JSON.parse(fs.readFileSync(path.join(root, 'src/_data/toolpages', tool.slug + '.json'), 'utf8'))
]));

const entries = [
  {
    slug: 'length-distance-converter', angle: 'exact metric and imperial distance conversions',
    intro: 'Length measurements appear in construction, sport, travel, design and everyday shopping, but the same distance may be written in incompatible units. The Length & Distance Converter turns one entered value into a second unit without losing tiny or very large magnitudes. Its report keeps the original value, both unit names and the conversion basis together.',
    purpose: 'Use this converter when a drawing, recipe, route or specification uses a different unit from your notes. It is also useful for checking a manual conversion before a larger calculation. The tool covers metres through nautical miles, so the source and destination can both be metric, both imperial or a mixture.',
    controls: 'Enter the value, choose From unit and choose To unit. The default converts one international mile to kilometres. The operation runs only when you press Convert length; Reset restores those defaults and clears the result.',
    example: { code: 'Input: 1 mi\nConverted length: 1.609344 km', walkthrough: 'One international mile is exactly 1609.344 metres. Dividing by 1000 gives 1.609344 kilometres, which is the value shown. Because the definition is exact, the trailing digits are meaningful within this conversion.', alternate: 'Change the input to 12 and the from unit to in. Twelve inches equal one foot, so the report returns 1 ft. This is a quick way to confirm that the direction of conversion is correct.' },
    output: 'The report identifies the entered quantity and unit, then gives the converted value and destination unit. A short note states the exact definitions used. Copy preserves the complete lines, while Download saves a plain-text report named after the tool.',
    limits: 'The converter treats length as a scalar distance. It does not calculate map routes, correct for map projection distortion or account for material expansion. Nautical miles are converted using the exact international definition of 1852 metres, not an approximate historical value.',
    mistakes: 'Do not convert square or cubic quantities with the linear length tool; area and volume require squared or cubed factors. Also avoid mixing US survey units with international units without checking the specification. A rounded miles-to-kilometres factor can produce a plausible but inaccurate answer.',
    workflow: 'Identify the unit printed beside the source value, not merely the unit you wish the result used. Enter the value and destination unit, run the conversion and compare the order of magnitude with a rough estimate. Copy the report into the calculation that follows.',
    privacy: 'The conversion runs locally and sends no distance data to a server. That makes the page suitable for ordinary measurements, but a confidential site dimension should still be cleared with Reset before a shared device is handed over.',
    takeaways: ['The default converts 1 international mile to 1.609344 km.', 'Ten length units are supported, including micrometres and nautical miles.', 'Conversion factors use exact international definitions where available.', 'Area and volume need their own converters because factors are squared or cubed.', 'Only the selected value and units are sent to the browser-local operation.'],
    faq: [['Does one mile always mean the same distance?', 'This tool uses the exact international mile of 1609.344 m. A US survey mile is a different definition and is not offered as a separate unit.'], ['Can I convert nautical miles?', 'Yes. One nautical mile is exactly 1852 m in this converter.'], ['Why are micrometres written as um?', 'The short unit key avoids special characters in the control value. It represents the same micrometre unit.'], ['Can I convert area here?', 'No. Use the Area Converter so square-unit factors are applied correctly.']],
    coverAlt: 'A ruler, kilometre marker and nautical route showing one mile converted to 1.609344 kilometres', coverCaption: 'A clear source unit and exact factor make a distance conversion easy to verify.'
  },
  {
    slug: 'mass-weight-converter', angle: 'mass, weight and gravity-aware unit conversion',
    intro: 'Mass and weight are related but not interchangeable: mass describes the amount of matter, while weight is the gravitational force acting on that mass. The Mass & Weight Converter separates those unit families and uses gravity only when a cross-conversion requires it. That prevents a kilogram from being silently treated as a kilogram-force without a stated assumption.',
    purpose: 'Use it for recipes, shipping notes, engineering worksheets and physics problems that mix kilograms, pounds, slugs, newtons or pound-force. Same-family conversion is direct. Converting mass to weight or weight to mass requires a positive gravity value, which defaults to standard Earth gravity.',
    controls: 'Select a source unit from the combined mass and weight list, then select the destination. The default converts one pound of mass to kilograms. Gravity is read only for cross-family conversion, so an invalid gravity field cannot block a simple lb-to-kg result.',
    example: { code: 'Input: 1 lb\nConverted quantity: 0.45359237 kg', walkthrough: 'The international pound is defined as exactly 0.45359237 kilograms. The result therefore preserves all digits in the definition. No gravity value is needed because both units belong to the mass family.', alternate: 'Choose kg as the source and N as the destination. With gravity set to 9.80665 m/s2, one kilogram weighs 9.80665 newtons. Change gravity to model another celestial body.' },
    output: 'The report shows the input and output quantities with their units. It states whether the operation stayed within mass, stayed within weight or crossed between them. A cross-conversion also reports the gravity used, making the physical assumption visible.',
    limits: 'Kilogram-force and pound-force are conventional force units tied to standard gravity. The tool does not model apparent weight in an accelerating frame, buoyant corrections or local gravity variation. A slug is an imperial mass unit, not another spelling of pound-force.',
    mistakes: 'Do not compare mass units directly with force units as if their names were equivalent. Also avoid using the converter to solve a dynamics problem without deciding whether a scale reading represents mass or force. Check the unit family before entering a value.',
    workflow: 'Classify the quantity first as mass or force. Pick units from that family, enter the known value and inspect the report basis. For a cross-conversion, verify the gravity field and record it beside the result so another reader knows why the number changes.',
    privacy: 'Values are processed entirely in the browser. A shipment mass or engineering load may be commercially sensitive, so reset the form and review copied reports before sharing them beyond the intended project.',
    takeaways: ['One pound of mass converts exactly to 0.45359237 kg.', 'Mass-to-weight and weight-to-mass conversion uses the supplied gravity.', 'Same-family conversions do not depend on the gravity field.', 'Kilogram-force and pound-force are force units, while slug is mass.', 'Cross-conversion reports state the gravity assumption.'],
    faq: [['Why does gravity matter?', 'Gravity is required only when changing between mass and weight. Weight equals mass multiplied by gravitational acceleration.'], ['Is one kilogram always 9.80665 newtons?', 'Only under standard gravity. On another planet or in an accelerating frame, the weight differs.'], ['Can I convert newtons to pounds?', 'Convert to pound-force with lbf. The pound without force in its name is a mass unit in this tool.'], ['What is a slug?', 'A slug is an imperial unit of mass. One slug weighs about 32.174 pounds-force under standard gravity.']],
    coverAlt: 'A balance measuring mass beside a spring scale measuring weight with the gravity equation', coverCaption: 'Mass stays the same while weight depends on the local gravitational field.'
  },
  {
    slug: 'area-converter', angle: 'square-unit, hectare and acre conversions',
    intro: 'Area calculations need squared conversion factors, not the linear factors used for length. The Area Converter applies the correct square relationships across metric and imperial units and includes hectares, acres and square miles. It is designed for quick checks where a handwritten exponent or unit label could otherwise change the answer.',
    purpose: 'Use it to compare floor plans, land measurements, material coverage, screen layouts and scientific areas. The tool accepts both tiny square millimetres and large square miles. A compact report makes it easier to carry a converted area into a later cost or density calculation.',
    controls: 'Enter the area, choose the source unit and choose the destination. The default converts one acre to square metres. Run the operation explicitly with Convert area; Reset returns the default example and clears any prior report.',
    example: { code: 'Input: 1 acre\nConverted area: 4046.8564224 m2', walkthrough: 'An international acre is exactly 4046.8564224 square metres. The report preserves that exact value instead of rounding it to a classroom approximation. This matters when the result will be used in another multiplication.', alternate: 'Convert one square kilometre to hectares. Because one kilometre squared contains one million square metres and one hectare is 10000 square metres, the answer is 100 ha.' },
    output: 'The result lists the input area and unit, the converted area and unit, and a note about square-unit factors. Copy and Download preserve those labels, reducing the chance that a bare number is later mistaken for length or volume.',
    limits: 'The converter does not measure irregular land boundaries, correct geospatial projections or calculate the area of a shape from coordinates. It only changes the unit of an area that is already known. Survey acreage should be verified against the legal definition used in the source document.',
    mistakes: 'Do not apply the linear converter and then forget to square the result. For example, one square foot is 0.09290304 square metres, not 0.3048 square metres. Also keep hectare and acre labels attached when comparing listings from different countries.',
    workflow: 'Write the source area with its unit exactly as supplied. Choose the destination used by the next calculation, run the converter and inspect whether the magnitude is reasonable. Save the report alongside the original measurement rather than replacing it without a trace.',
    privacy: 'Area data is calculated locally and is not uploaded. Site dimensions and property figures can be confidential, so use Reset before leaving the page on a shared computer and avoid copying sensitive values into public documents.',
    takeaways: ['One acre equals exactly 4046.8564224 m2.', 'Square-unit factors are derived from squared length definitions.', 'Ten units include square miles, hectares and acres.', 'The tool converts known areas but does not measure boundaries.', 'Keeping the unit with the number prevents later area-length confusion.'],
    faq: [['Why is one acre not a round metric value?', 'The acre is a historical unit with an exact international definition of 4046.8564224 m2.'], ['How many hectares are in one square kilometre?', 'Exactly 100 hectares.'], ['Can I use this for floor area?', 'Yes, as long as the area is already known. Use square metres or square feet as the input unit.'], ['Does it measure land?', 'No. It converts an existing area value and does not calculate an irregular boundary.']],
    coverAlt: 'An acre boundary beside square metre and hectare tiles showing 4046.8564224 square metres', coverCaption: 'Square units need squared factors and a clear destination label.'
  },
  {
    slug: 'volume-capacity-converter', angle: 'cubic units and US versus imperial capacity',
    intro: 'Volume describes three-dimensional space, while capacity often names the amount a container can hold. The Volume & Capacity Converter handles both cubic units and familiar liquid measures, while keeping US and imperial definitions separate. That distinction is important because a US gallon and an imperial gallon are not interchangeable.',
    purpose: 'Use it for cooking, fuel planning, shipping, aquarium capacity and laboratory estimates. The unit list includes litres, cubic metres, cubic inches, cubic feet and several US and imperial container measures. The result is useful as an input to density or buoyancy calculations after the volume is converted.',
    controls: 'Enter the volume, choose From unit and choose To unit. The default converts one US gallon to litres. Press Convert volume to run; Reset restores the example. The labels identify US and imperial options so the correct family can be selected deliberately.',
    example: { code: 'Input: 1 US gallon\nConverted volume: 3.785411784 L', walkthrough: 'A US liquid gallon is defined as 231 cubic inches, which equals exactly 3.785411784 litres. The converter preserves that value. Selecting an imperial gallon instead produces about 4.54609 litres.', alternate: 'Convert 1000 mL to cm3. One millilitre is exactly one cubic centimetre, so the answer is 1000 cm3. This equivalence is useful when switching between capacity labels and solid-volume units.' },
    output: 'The report shows the input value and capacity unit, then the converted value and unit. Its note states that US and imperial definitions are kept separate. Copy and Download include both labels so the result remains usable outside the page.',
    limits: 'The tool does not calculate container geometry, account for thermal expansion or distinguish dry US measures from liquid US measures. The gallon options are liquid-volume definitions. Real usable capacity may be lower than nominal because of headspace, walls or shape.',
    mistakes: 'Do not select an imperial unit when the source says US, or vice versa. Also avoid applying a linear conversion three times manually with rounded factors; the volume tool applies the exact cubic relationship. Check whether a recipe uses fluid ounces rather than ounces of mass.',
    workflow: 'Identify the exact volume standard on the source label. Enter the known quantity, select the destination unit used by the next task and compare the result with a rough container estimate. Record the standard when copying a gallon-based result.',
    privacy: 'All conversion arithmetic stays on the device. Fuel, shipment or proprietary process volumes may be sensitive; clear the form with Reset and review downloaded reports before sharing them.',
    takeaways: ['One US gallon equals exactly 3.785411784 L.', 'US and imperial capacity definitions are separate options.', 'One mL equals exactly one cm3.', 'Twelve volume units cover cubic, metric and liquid measures.', 'Nominal container capacity may differ from usable volume.'],
    faq: [['Are US and imperial gallons the same?', 'No. One US liquid gallon is about 3.785 L, while one imperial gallon is about 4.546 L.'], ['Does mL mean mass?', 'No. mL is volume and equals exactly one cubic centimetre. Milligrams are mass.'], ['Are the US dry measures included?', 'No. The US gallon, quart, pint and fluid ounce options use liquid-volume definitions.'], ['Can I calculate a tank capacity from its dimensions?', 'Use a geometry calculation first. This tool converts a known volume into another unit.']],
    coverAlt: 'US and imperial gallon containers compared with a litre measure and cubic centimetre cube', coverCaption: 'Capacity labels must retain their national definition and volume unit.'
  },
  {
    slug: 'time-duration-converter', angle: 'duration conversion with a defined Julian year',
    intro: 'Time appears in schedules, scientific measurements, media and project plans at scales from nanoseconds to years. The Time & Duration Converter moves between those scales using explicit factors. Its year option is a Julian year of exactly 365.25 days, which avoids ambiguity between calendar and astronomical conventions.',
    purpose: 'Use it to compare durations recorded in different units, convert media timestamps or prepare values for speed and frequency calculations. The operation covers nine units, including microseconds, weeks and years. It is a unit conversion, not a date calculator, so it does not need a starting date or time zone.',
    controls: 'Enter a nonnegative duration, choose the source unit and choose the destination. The default converts two hours to minutes. Run with Convert duration or restore the example with Reset. Negative durations are rejected because they are not meaningful for this converter.',
    example: { code: 'Input: 2 h\nConverted duration: 120 min', walkthrough: 'One hour contains 60 minutes, so two hours equal 120 minutes. The same factor logic supports smaller units: one millisecond is 0.001 seconds and one microsecond is 0.000001 seconds.', alternate: 'Convert one Julian year to days. The defined year contains exactly 365.25 days, giving 365.25 day. A calendar-year task should instead check the specific dates involved.' },
    output: 'The report lists the input duration, converted duration and the year convention. Compact formatting preserves very small values rather than displaying them as zero. Copy and Download retain the unit labels and note for later use.',
    limits: 'The converter does not account for leap seconds, daylight-saving changes or the varying number of days in calendar months. Its year is fixed at 365.25 days. Time-zone-aware deadlines and elapsed calendar dates require a date/time tool instead.',
    mistakes: 'Do not use the Julian year for a legal deadline that depends on calendar dates. Avoid rounding microseconds before combining them with seconds. Also remember that minutes and seconds are units of duration, while a clock time is a separate concept.',
    workflow: 'State whether the task needs a fixed duration or a calendar-date difference. For a fixed duration, enter the value, select both units and check the magnitude. When a result feeds a speed calculation, convert it to the same time base used by the distance.',
    privacy: 'Durations are processed locally and no schedule is uploaded. A duration can still reveal project timing, so clear sensitive values before sharing the browser and review copied reports before publishing them.',
    takeaways: ['Two hours convert to 120 minutes.', 'A year is defined as exactly 365.25 days.', 'Nine units range from nanoseconds to Julian years.', 'Negative durations are rejected.', 'Calendar dates and leap seconds are outside this tool’s scope.'],
    faq: [['Does the tool handle leap years?', 'It uses a fixed Julian year of 365.25 days. It does not calculate a specific calendar-year duration.'], ['Can I convert a date difference?', 'Use this tool only after you know the elapsed duration in a fixed unit. A date calculator is needed for calendar arithmetic.'], ['Why are ns, us and ms shown?', 'They are nanosecond, microsecond and millisecond keys that avoid special characters in the unit control.'], ['Are negative durations allowed?', 'No. Enter a nonnegative duration, even if you later need to assign a direction in another formula.']],
    coverAlt: 'A timeline from nanosecond to Julian year with two hours highlighted as 120 minutes', coverCaption: 'A fixed duration conversion is separate from calendar-date arithmetic.'
  },
  {
    slug: 'speed-velocity-converter', angle: 'speed magnitude across metric and imperial units',
    intro: 'Speed is often quoted in different units depending on the vehicle, sport or scientific context. The Speed & Velocity Converter changes the magnitude between metres per second, kilometres per hour, miles per hour, feet per second, knots and centimetres per second. It does not assign a direction, so the result is best understood as speed.',
    purpose: 'Use it to compare vehicle limits, running pace data, wind readings, boat speeds or motion worksheets. It is also a useful companion to the Speed, Distance & Time Calculator when one value needs to be expressed in a compatible unit before a calculation begins.',
    controls: 'Enter the speed magnitude, select the source unit and select the destination. The default converts 60 mph to km/h. Press Convert speed to run; Reset restores the defaults and clears the report.',
    example: { code: 'Input: 60 mph\nConverted speed: 96.56064 km/h', walkthrough: 'One mile is 1609.344 metres and one hour is 3600 seconds, so one mph equals 0.44704 m/s. Multiplying by 3.6 gives 1.609344 km/h. For 60 mph, the exact result is 96.56064 km/h.', alternate: 'Convert one knot to m/s. A knot is one nautical mile per hour, so it equals 1852 divided by 3600, or about 0.514444 m/s.' },
    output: 'The report keeps the input and converted units together and notes that direction is not represented. A conversion is shown with eight significant digits where needed, preserving values that would disappear under fixed decimal rounding.',
    limits: 'The tool converts speed magnitude only. It does not calculate vectors, relative velocity, acceleration or ground speed from wind. For vector work, keep component signs and directions separately rather than relying on a single speed number.',
    mistakes: 'Do not divide by 60 when converting mph to m/s; the correct factor includes both distance and time. Avoid treating km/h and m/s as nearly interchangeable. When using a result in distance-time arithmetic, convert it to the time and distance units used by that calculation.',
    workflow: 'Confirm that the source is a speed rather than an acceleration or pace with a different convention. Select the unit needed by the next task, run the conversion and compare the result with a rough estimate. Copy the unit-bearing report into the next calculation.',
    privacy: 'The calculation runs entirely in the browser. Travel or performance data may be sensitive, so reset the form before handing over a shared device and review any copied report before posting it.',
    takeaways: ['60 mph converts exactly to 96.56064 km/h.', 'Six speed units include knots and feet per second.', 'The tool converts magnitude, not direction.', 'Exact conversion factors preserve small and large results.', 'Use a vector calculation for relative or signed velocity.'],
    faq: [['Is velocity the same as speed?', 'Velocity includes direction. This tool converts the magnitude only.'], ['How many km/h is 60 mph?', 'Exactly 96.56064 km/h.'], ['What unit is used for ships and aircraft?', 'A knot, equal to one nautical mile per hour.'], ['Can it convert running pace?', 'Not directly. Pace is often minutes per distance, the inverse of speed, and needs a pace calculation first.']],
    coverAlt: 'A car speedometer and scientific motion marker converting 60 miles per hour to 96.56064 kilometres per hour', coverCaption: 'Speed conversion changes the unit of magnitude, not the direction of motion.'
  },
  {
    slug: 'acceleration-converter', angle: 'acceleration units and standard gravity',
    intro: 'Acceleration combines a change in velocity with elapsed time, and its value can be expressed in several unit systems. The Acceleration Converter moves between metres per second squared, centimetres per second squared, feet per second squared and standard gravity. It gives a fast way to compare kinematics data with g-force language.',
    purpose: 'Use it for physics homework, motion analysis, vehicle testing and equipment specifications. The g option means standard gravitational acceleration, exactly 9.80665 m/s2. The converter does not decide whether a quoted acceleration is physically reasonable; it only changes units.',
    controls: 'Enter a signed acceleration if the direction matters, then choose the source and destination units. The default converts one g to m/s2. Run with Convert acceleration or use Reset to restore the example. Negative values are allowed because acceleration can point opposite the chosen positive direction.',
    example: { code: 'Input: 1 g\nConverted acceleration: 9.80665 m/s2', walkthrough: 'Standard gravity is defined as exactly 9.80665 metres per second squared. The result therefore uses that exact value. Converting in the other direction divides an m/s2 value by the same constant.', alternate: 'Convert 100 cm/s2 to m/s2. Since one metre contains 100 centimetres, divide by 100 to obtain 1 m/s2. This shows why the exponent affects the factor.' },
    output: 'The report identifies the input and output acceleration with their units and states the standard-gravity definition. Copy and Download preserve those labels and the note, making the converted value easier to audit.',
    limits: 'The converter assumes consistent unit definitions and does not calculate acceleration from velocity and time. A g unit here is a unit of acceleration, not a complete description of force experienced by a person. Rotating frames and coordinate choices still matter.',
    mistakes: 'Do not convert g using 9.8 m/s2 when exact standard gravity is required. Avoid applying a linear centimetre-to-metre factor without the squared denominator. Check the sign if the result will be used in a vector equation.',
    workflow: 'Decide whether the next calculation uses SI, imperial or standard-gravity units. Convert the acceleration to that basis, then carry the sign and unit into the formula. For a result obtained experimentally, retain the original precision and significant figures.',
    privacy: 'Values remain in the local browser. Test data and proprietary motion measurements should be cleared after use, and copied reports should be reviewed before they leave the device.',
    takeaways: ['One g equals exactly 9.80665 m/s2.', 'Four acceleration units are supported.', 'Signed acceleration values are accepted.', 'The converter changes units but does not derive acceleration.', 'Standard gravity is an exact reference value.'],
    faq: [['What does g mean here?', 'Standard gravitational acceleration, exactly 9.80665 m/s2.'], ['Can acceleration be negative?', 'Yes. The sign represents direction relative to the chosen positive axis.'], ['Does one g always mean 9.8 m/s2?', 'This tool uses the exact standard value 9.80665 m/s2 rather than a rounded 9.8.'], ['Can I calculate g-force on a person?', 'Use this only for unit conversion. A full force calculation also needs mass and the relevant acceleration vector.']],
    coverAlt: 'A motion graph and standard-gravity marker converting one g to 9.80665 metres per second squared', coverCaption: 'Acceleration units must retain the per-second-squared denominator.'
  },
  {
    slug: 'temperature-converter', angle: 'offset temperature scales and absolute zero',
    intro: 'Temperature conversion is different from multiplying by a simple unit factor because Celsius, Fahrenheit, Kelvin and Rankine use different zeros and, in two cases, different scale sizes. The Temperature Converter applies the correct affine transformations and rejects values below absolute zero. Its report keeps the scale labels explicit.',
    purpose: 'Use it for weather comparisons, cooking, laboratory records and thermodynamic problems. Kelvin and Rankine are absolute scales, so they are especially important when a formula requires thermodynamic temperature. The tool also makes it easy to verify a Fahrenheit-to-Celsius homework result.',
    controls: 'Enter the temperature, choose the source scale and choose the destination. The default converts 32 F to 0 C. Press Convert temperature; Reset restores those values. A value below absolute zero produces an error rather than an unphysical result.',
    example: { code: 'Input: 32 F\nConverted temperature: 0 C', walkthrough: 'Subtract 32 from the Fahrenheit reading and multiply by 5/9. For 32 F, that gives zero degrees Celsius. The same temperature is 273.15 K, showing why the numeric value alone is not enough without the scale.', alternate: 'Convert 100 C to F. Multiply by 9/5 and add 32, giving 212 F. This is the boiling point of water near standard atmospheric pressure, not an exact universal boiling point.' },
    output: 'The result lists both temperatures with their scale names and notes that values below absolute zero are invalid. The report uses compact formatting and keeps degree labels in the unit names, avoiding ambiguity when copied into another document.',
    limits: 'The converter does not model pressure-dependent phase changes or material-specific temperature effects. The boiling and freezing examples apply near standard atmospheric pressure. Absolute zero is the physical lower bound represented by the supported scales.',
    mistakes: 'Do not convert Celsius to Kelvin by multiplying by a ratio; add 273.15. Do not convert Fahrenheit to Celsius by only subtracting 32; the 5/9 factor is also required. Keep a temperature difference separate from an absolute temperature when using ratios in physics.',
    workflow: 'Identify the exact scale before entering the value. If a thermodynamic equation is next, convert to Kelvin. Run the operation and compare the result with a known reference such as the freezing point of water, then copy the report with both scale names.',
    privacy: 'The conversion runs locally and sends no data. Environmental or laboratory temperatures are usually low-sensitivity, but reset the page when it is part of a shared workstation.',
    takeaways: ['32 F converts exactly to 0 C.', 'Kelvin and Rankine are absolute temperature scales.', 'Values below absolute zero are rejected.', 'Temperature differences and absolute temperatures need different handling.', 'Scale names must travel with every copied result.'],
    faq: [['Why is temperature conversion not a simple factor?', 'Celsius and Fahrenheit have offset zeros, so their transformations include addition or subtraction.'], ['How do I convert Celsius to Kelvin?', 'Add 273.15 to the Celsius value.'], ['Is 100 C always the boiling point?', 'It is the boiling point of water near standard atmospheric pressure; pressure changes that temperature.'], ['Can I enter a temperature below absolute zero?', 'No. The tool rejects physically impossible temperatures.']],
    coverAlt: 'Celsius, Fahrenheit and Kelvin scales aligned at freezing and boiling reference points', coverCaption: 'Temperature scales have different zeros and must be converted with offsets.'
  },
  {
    slug: 'pressure-converter', angle: 'pressure units from pascals to atmospheres and psi',
    intro: 'Pressure values appear in weather, hydraulics, tyres, vacuum systems and fluids. The Pressure Converter brings common units onto one basis, from pascals and bar to atmospheres, psi, millimetres of mercury, torr and inches of mercury. It uses a standard atmosphere of 101325 Pa and keeps the conventional mercury definitions visible.',
    purpose: 'Use it when a gauge, specification or worksheet uses a different pressure unit from your calculation. It is useful before hydrostatic pressure work, equipment comparisons or checks against manufacturer limits. The converter handles known pressure values; it does not calculate pressure from force and area.',
    controls: 'Enter the pressure, choose the source unit and choose the destination. The default converts one atmosphere to kilopascals. Press Convert pressure to run; Reset restores the example. Negative pressure can be entered, but its physical meaning depends on whether the source is gauge or absolute.',
    example: { code: 'Input: 1 atm\nConverted pressure: 101.325 kPa', walkthrough: 'One standard atmosphere is exactly 101325 pascals. Dividing by 1000 gives 101.325 kilopascals. The report retains this exact conversion rather than a rounded weather approximation.', alternate: 'Convert 14.696 psi to atm. The result is close to one atmosphere, but psi and atm are defined differently, so the converted value is not exactly 1.' },
    output: 'The report shows the input and converted pressure with their units and states the standard-atmosphere basis. Copy and Download preserve those labels, which is important because a bare pressure number has no reliable meaning.',
    limits: 'The converter does not add atmospheric pressure to a gauge reading or subtract it to obtain absolute pressure. Conventional mmHg, torr and inHg are unit definitions, not a model of a real mercury manometer at arbitrary temperature.',
    mistakes: 'Do not mix gauge and absolute pressure without converting the reference first. Avoid rounding one atmosphere to 100 kPa when an exact result is required. Check whether equipment limits are stated in psi, bar or another unit before comparing them.',
    workflow: 'Determine whether the source pressure is gauge or absolute and keep that reference with the value. Select the destination used by the next calculation, run the converter and compare the result with the relevant equipment or weather reference. Save the report with the reference type.',
    privacy: 'Pressure readings are processed locally. Industrial process values may be sensitive, so reset the form and review copied results before sharing them.',
    takeaways: ['One standard atmosphere equals exactly 101325 Pa.', 'Ten pressure units include psi, bar, torr and mmHg.', 'Gauge and absolute pressure references are not automatically converted.', 'Conventional mercury units use defined pressure equivalents.', 'The tool converts known pressure rather than calculating it from force.'],
    faq: [['Is one atmosphere exactly 100 kPa?', 'No. It is exactly 101325 Pa, or 101.325 kPa.'], ['Does the tool convert gauge pressure to absolute pressure?', 'No. It changes units while preserving the pressure reference you supplied.'], ['Are mmHg and torr identical?', 'They use nearly identical conventional values in this tool; both are defined pressure units rather than live manometer readings.'], ['Can I enter negative pressure?', 'Yes, but you must interpret it correctly, especially when comparing gauge and absolute readings.']],
    coverAlt: 'A pressure gauge linked to pascal, bar, atmosphere and psi unit tiles', coverCaption: 'A pressure conversion must preserve both the unit and the gauge or absolute reference.'
  },
  {
    slug: 'force-converter', angle: 'force conversion across SI and conventional units',
    intro: 'Force may be expressed in newtons, pounds-force, kilograms-force or smaller traditional units. The Force Converter uses explicit factors and standard gravity for kilogram-force and pound-force. It is a unit converter, not a dynamics solver, so the force must already be known before conversion begins.',
    purpose: 'Use it to compare engineering loads, fastener ratings, spring specifications and physics worksheet values. The tool covers six units from dynes to kilonewtons. It is especially useful when a result from F = ma or W = mg needs to be expressed in a unit used by another document.',
    controls: 'Enter the signed force, select From unit and select To unit. The default converts one pound-force to newtons. Run with Convert force or restore the example with Reset. Negative values are allowed and retain their direction sign.',
    example: { code: 'Input: 1 lbf\nConverted force: 4.4482216152605 N', walkthrough: 'One pound-force is the force on one pound of mass under standard gravity. Multiplying 0.45359237 kg by 9.80665 m/s2 gives 4.4482216152605 newtons.', alternate: 'Convert one kilogram-force to newtons. One kilogram multiplied by standard gravity gives 9.80665 N. This is a weight near Earth’s surface, not a universal property of one kilogram.' },
    output: 'The report lists the original force, converted force and unit names. A note states that kilogram-force and pound-force use standard gravity. Copy and Download retain the sign and labels for later calculations.',
    limits: 'The converter does not determine the net force on an object or combine multiple vectors. Kilogram-force is a conventional unit and should not be confused with kilograms of mass. Local gravity or an accelerating frame can change an actual weight.',
    mistakes: 'Do not convert pounds of mass directly to newtons without using gravity and pound-force. Avoid dropping a negative sign when comparing directions. Check whether a specification means force, mass or pressure before selecting a unit.',
    workflow: 'Start from a known force value and retain its direction if relevant. Select the destination unit used by the next task, run the converter and compare the magnitude with a manual estimate. Keep the report with the original load description.',
    privacy: 'Force values remain in the browser. Load ratings and design calculations may be proprietary, so clear the page and review downloaded reports before sharing them.',
    takeaways: ['One pound-force converts to about 4.44822 N.', 'Kilogram-force and pound-force use standard gravity.', 'Six force units are supported.', 'Signed values preserve direction relative to a chosen axis.', 'The tool converts known force but does not solve vector dynamics.'],
    faq: [['Is a pound the same as a pound-force?', 'No. A pound can mean mass; lbf explicitly means force.'], ['How is kilogram-force defined?', 'It is the force on one kilogram under standard gravity, equal to 9.80665 N.'], ['Can I convert negative force?', 'Yes. The sign is preserved as a scalar direction relative to your chosen reference.'], ['Does this calculate net force?', 'No. Combine vectors and calculate net force separately before converting the result.']],
    coverAlt: 'A spring scale and force arrows comparing one pound-force with 4.44822 newtons', coverCaption: 'Conventional force units such as lbf and kgf depend on a stated gravity convention.'
  },
  {
    slug: 'energy-work-heat-converter', angle: 'energy conversion with explicit calorie and electronvolt conventions',
    intro: 'Energy, work and heat share units, but their values may arrive in joules, calories, kilowatt-hours, electronvolts, BTU or ergs. The Energy, Work & Heat Converter brings them onto one basis while stating the conventions used. Its significant-digit formatting keeps extremely small values, such as one electronvolt in joules, visible.',
    purpose: 'Use it for physics, nutrition, heating, electricity and engineering checks. The tool covers ten energy units and keeps thermochemical calories separate from other definitions. A converted energy can then feed work, kinetic-energy or power calculations when the time basis is supplied elsewhere.',
    controls: 'Enter the energy, choose the source unit and choose the destination. The default converts one kilowatt-hour to megajoules. Press Convert energy; Reset restores the example. The report explains the calorie and electronvolt conventions used.',
    example: { code: 'Input: 1 kWh\nConverted energy: 3.6 MJ', walkthrough: 'One kilowatt-hour is 1000 watts multiplied by 3600 seconds, which equals 3.6 million joules or 3.6 megajoules. The unit name already contains the time factor, so no separate time conversion is needed.', alternate: 'Convert 1 eV to J. The exact result is 1.602176634e-19 J. The scientific notation is intentional and prevents a tiny nonzero energy from being rounded to zero.' },
    output: 'The result lists the input and converted energy with unit labels and a convention note. Copy and Download preserve scientific notation and explanatory lines, making the report suitable for a worksheet or calculation log.',
    limits: 'The converter does not decide whether an energy transfer is work, heat or internal-energy change; it only changes units. Thermochemical calories are used, while food labels commonly use kilocalories. Real-system efficiency and losses require additional information.',
    mistakes: 'Do not confuse calorie with kilocalorie or watt-hour with watt. Avoid copying a rounded electronvolt factor into a tiny-energy calculation. When converting power to energy, remember that time must be included with consistent units.',
    workflow: 'Identify the convention behind the source value, especially for calories and BTU. Choose the destination used by the next calculation, run the converter and inspect the order of magnitude. Keep the convention note with any copied result.',
    privacy: 'Energy data is processed locally. Consumption and proprietary process measurements can be sensitive, so reset the form and review reports before sharing them.',
    takeaways: ['One kWh equals exactly 3.6 MJ.', 'One eV equals exactly 1.602176634e-19 J.', 'Ten energy units are supported.', 'Calories use the thermochemical definition.', 'Tiny nonzero values are preserved with scientific notation.'],
    faq: [['Is a watt the same as a watt-hour?', 'No. A watt is power; a watt-hour is energy equal to power multiplied by time.'], ['Which calorie definition is used?', 'The thermochemical calorie, equal to exactly 4.184 joules.'], ['Why does one eV appear in scientific notation?', 'The value is extremely small, so scientific notation keeps the nonzero result readable.'], ['Does this calculate heating efficiency?', 'No. It converts energy units only; efficiency needs input and useful-output energy.']],
    coverAlt: 'Joule, kilowatt-hour, calorie and electronvolt energy tiles with exact conversion values', coverCaption: 'Energy units carry conventions that must remain visible in a converted result.'
  },
  {
    slug: 'power-converter', angle: 'power conversion with mechanical horsepower',
    intro: 'Power measures how quickly energy is transferred or work is done. The Power Converter changes units between watts, kilowatts, megawatts, mechanical horsepower, BTU per hour and calories per second. It uses the mechanical horsepower definition and states that basis in the report.',
    purpose: 'Use it for engines, motors, heaters, electrical equipment and physics exercises. A power value may be quoted in horsepower on a machine and required in watts by a calculation. The converter provides a reliable bridge without mixing power and energy units.',
    controls: 'Enter the power, select the source unit and select the destination. The default converts one mechanical horsepower to watts. Run with Convert power or use Reset to restore the example. The operation is explicit and does not run on every field change.',
    example: { code: 'Input: 1 hp\nConverted power: 745.6998715822702 W', walkthrough: 'Mechanical horsepower is defined as exactly 745.6998715822702 watts. The report preserves that value. Metric horsepower uses a slightly different definition and is not the hp option here.', alternate: 'Convert one kilowatt to BTU per hour. The result follows from one watt being one joule per second and the chosen BTU convention.' },
    output: 'The report shows the input power, converted power and unit names, with a note that horsepower means mechanical horsepower. Copy and Download keep those labels and the convention statement together.',
    limits: 'The converter does not calculate energy consumption without time or account for motor losses. Real machines may be rated by input or output power, and those are not interchangeable. Heating and cooling capacities can use additional regional conventions.',
    mistakes: 'Do not compare horsepower ratings without checking whether they are mechanical or metric. Avoid treating kW as kWh; power must be multiplied by time to obtain energy. Check whether a device rating is continuous, peak or startup power.',
    workflow: 'Identify the rating type and convention before conversion. Choose the destination required by the next calculation, run the tool and compare the result with the equipment description. Retain the rating context with the converted value.',
    privacy: 'Power values are calculated locally and are not uploaded. Commercial equipment data should still be cleared from a shared device and reviewed before being copied into public reports.',
    takeaways: ['One mechanical horsepower is about 745.6999 W.', 'Six power units are supported.', 'Horsepower here uses the mechanical definition.', 'Power and energy are different quantities.', 'The converter does not calculate consumption or efficiency.'],
    faq: [['Is horsepower always the same?', 'No. This tool uses mechanical horsepower; metric horsepower is a different definition.'], ['How do I convert kW to kWh?', 'Multiply power in kW by operating time in hours.'], ['Does this include motor efficiency?', 'No. It converts a known power value and does not model losses.'], ['Can it convert BTU per hour?', 'Yes. Select btuPerH as either the source or destination unit.']],
    coverAlt: 'An engine and electric motor comparing one mechanical horsepower with 745.6999 watts', coverCaption: 'Power conversion must preserve the horsepower convention and the distinction from energy.'
  },
  {
    slug: 'density-specific-gravity-converter', angle: 'density units and dimensionless specific gravity',
    intro: 'Density compares mass with volume, while specific gravity compares a material’s density with a reference density. The Density & Specific Gravity Converter supports both tasks without mixing their units. A reference density is required only when converting to or from the dimensionless SG option.',
    purpose: 'Use it for material selection, liquid comparisons, laboratory work and checks between kg/m3, g/cm3 and imperial density units. Same-family conversion does not use the reference-density field. Cross-conversion with SG uses the reference you provide, with water at about 1000 kg/m3 as the default.',
    controls: 'Enter the density or specific gravity, choose the source and destination units and set the reference density only when SG is involved. The default converts 1 g/cm3 to 1000 kg/m3. Run with Convert density; Reset restores the example.',
    example: { code: 'Input: 1 g/cm3\nConverted density: 1000 kg/m3', walkthrough: 'One gram per cubic centimetre equals 1000 kilograms per cubic metre because both mass and volume units change. The result is also numerically close to the specific gravity of water when the reference density is 1000 kg/m3.', alternate: 'Convert SG 0.8 with a reference density of 1000 kg/m3. The density is 800 kg/m3 because specific gravity is a ratio, not a unit of mass per volume.' },
    output: 'The report identifies the source and destination quantities and states whether a reference density was used. SG results are dimensionless. Copy and Download preserve the reference value so the ratio can be interpreted later.',
    limits: 'The tool does not model temperature-dependent density, mixtures or compressibility. The default reference represents water near 4 C, but the correct reference depends on the application. Imperial pound units are treated as pound-mass density.',
    mistakes: 'Do not attach kg/m3 units to specific gravity. Avoid using the same numeric value for g/cm3 and kg/m3; they differ by a factor of 1000. Check the reference density whenever SG appears in a conversion.',
    workflow: 'Decide whether the source is an absolute density or a dimensionless ratio. Choose the destination unit and, for SG, enter the intended reference density. Run the conversion and retain the reference value beside the result.',
    privacy: 'Density data is processed locally. Proprietary material or formulation data should be cleared with Reset and reviewed before any report is shared.',
    takeaways: ['One g/cm3 equals 1000 kg/m3.', 'Specific gravity is dimensionless.', 'Reference density defaults to 1000 kg/m3.', 'Same-family density conversion ignores the reference field.', 'Temperature and mixture effects are not modeled.'],
    faq: [['What is specific gravity?', 'It is a material’s density divided by a reference density. It has no unit.'], ['Is SG always compared with water?', 'Often, but not always. Enter the reference density required by your application.'], ['Does lb/ft3 mean weight density?', 'This tool treats it as pound-mass per cubic foot for density conversion.'], ['Can it model temperature changes?', 'No. Enter the density at the relevant temperature or use a material-specific model.']],
    coverAlt: 'A material density cube and reference-water vessel showing specific gravity as a dimensionless ratio', coverCaption: 'Specific gravity becomes meaningful only when its reference density is known.'
  },
  {
    slug: 'torque-converter', angle: 'torque conversion using perpendicular lever arms',
    intro: 'Torque measures the turning effect of a force applied at a distance from an axis. The Torque Converter changes units between newton metres, pound-force feet, kilogram-force metres and metric multiples. It is useful when a fastener, motor or lever calculation is expressed in a different unit system.',
    purpose: 'Use it for mechanical specifications, bicycle components, workshop notes and physics exercises. The converter works on a known torque value. It does not calculate torque from force and lever arm; that geometry must be established separately with a consistent perpendicular distance.',
    controls: 'Enter the signed torque, choose From unit and select To unit. The default converts one pound-force foot to newton metres. Run with Convert torque or restore the default with Reset. Negative values preserve the direction relative to the chosen rotational reference.',
    example: { code: 'Input: 1 lbf ft\nConverted torque: 1.3558179483314004 Nm', walkthrough: 'One pound-force equals 4.4482216152605 newtons and one foot equals 0.3048 metres. Multiplying gives 1.3558179483314004 newton metres.', alternate: 'Convert one kilogram-force metre to Nm. Since kilogram-force is 9.80665 newtons, the torque is 9.80665 Nm.' },
    output: 'The report lists the original and converted torque with their units and notes that torque is force multiplied by perpendicular lever-arm distance. Copy and Download retain the sign, units and explanatory note.',
    limits: 'The converter does not determine whether a force is perpendicular to a lever, calculate stress or verify safe tightening limits. Conventional kgf m and lbf ft units use standard gravity. Real threaded joints also involve friction and material properties.',
    mistakes: 'Do not use the total lever length when only the perpendicular distance matters. Avoid confusing torque with work even though both can use newton metres; their physical meanings differ. Check whether a tool specification uses Nm or N m with the same intended meaning.',
    workflow: 'Confirm the torque value and rotational direction, then select the unit required by the task. Run the converter and compare the magnitude with the equipment rating. Keep the original specification and converted report together.',
    privacy: 'Torque values remain in the local browser. Equipment and design data may be sensitive, so reset the page and review downloaded reports before sharing.',
    takeaways: ['One lbf ft is about 1.35582 Nm.', 'Seven torque units are supported.', 'Signed values preserve rotational direction.', 'Torque uses perpendicular lever-arm distance.', 'The converter does not verify safe fastener limits.'],
    faq: [['Is torque the same as work?', 'No. Torque is a turning effect; work is force applied through displacement along the force direction.'], ['What distance is used in torque?', 'The perpendicular distance from the axis to the force’s line of action.'], ['Can torque be negative?', 'Yes. The sign represents rotational direction relative to your reference.'], ['Does kgf m use standard gravity?', 'Yes. Kilogram-force is defined using standard gravity.']],
    coverAlt: 'A wrench applying force at a perpendicular lever arm with torque unit conversions', coverCaption: 'Torque depends on force and perpendicular distance, not merely the tool’s length.'
  },
  {
    slug: 'frequency-angular-velocity-converter', angle: 'cycles, revolutions and radians per time',
    intro: 'Frequency counts cycles per second, while angular velocity describes rotation in radians per unit time. The Frequency & Angular Velocity Converter links hertz, kilohertz, megahertz, rpm, radians per second and degrees per second. It uses the fact that one revolution equals 2 pi radians.',
    purpose: 'Use it for motors, audio, rotating machinery, waves and pendulum-related checks. A motor may be specified in rpm while a formula needs rad/s, or a signal may be given in kHz and compared with a time period. The converter keeps both descriptions on one consistent basis.',
    controls: 'Enter the frequency or angular velocity, select the source unit and choose the destination. The default converts 60 rpm to 1 Hz. Run with Convert frequency; Reset restores the example. Negative angular values are accepted when direction matters.',
    example: { code: 'Input: 60 rpm\nConverted frequency: 1 Hz', walkthrough: 'Sixty revolutions per minute equal one revolution per second, which is one hertz. The corresponding angular velocity is 2 pi radians per second.', alternate: 'Convert 360 deg/s to rad/s. Divide 360 by 180 and multiply by pi, giving 2 pi rad/s. Degrees and radians are two units for the same angle.' },
    output: 'The report shows the input and converted values with their units and states the revolution-to-radian relationship. Copy and Download preserve pi-based values in compact decimal form and keep the unit labels.',
    limits: 'The converter assumes a constant angular rate for the unit relationship and does not calculate phase, waveform shape or acceleration. A frequency in hertz counts cycles, while angular velocity uses radians; the factor 2 pi must not be omitted.',
    mistakes: 'Do not equate 60 rpm with 60 Hz. The minute-to-second conversion and revolution-to-cycle relationship both matter. Avoid mixing degrees and radians in the same angular formula without conversion.',
    workflow: 'Identify whether the source counts cycles, revolutions or angles per second. Select the destination required by the formula, run the converter and check whether a 2 pi factor is expected. Retain the unit with the result.',
    privacy: 'Frequency data is processed locally. Proprietary machine settings or signal values should be cleared from a shared session and reviewed before copying.',
    takeaways: ['60 rpm converts exactly to 1 Hz.', 'One revolution equals 2 pi radians.', 'Six frequency and angular-velocity units are supported.', 'Negative angular values retain direction.', 'The tool does not calculate phase or angular acceleration.'],
    faq: [['How is rpm related to Hz?', 'Divide rpm by 60 to obtain revolutions per second, which is hertz.'], ['Why does angular velocity use 2 pi?', 'One full revolution is 2 pi radians.'], ['Can frequency be negative?', 'The tool accepts signed angular values for direction; ordinary frequency is normally reported as a nonnegative magnitude.'], ['Does it convert wave phase?', 'No. It converts rates, not phase angles or waveform shapes.']],
    coverAlt: 'A rotating shaft and sine wave linking 60 rpm, one hertz and 2 pi radians per second', coverCaption: 'Cycles, revolutions and radians are related by a full turn of 2 pi.'
  },
  {
    slug: 'speed-distance-time-calculator', angle: 'average speed, distance and elapsed time',
    intro: 'The relationship between speed, distance and time is one of the first tools used in motion problems. The Speed, Distance & Time Calculator solves for any one of the three values while converting the selected distance, time and speed units. Its report makes the average-speed assumption explicit.',
    purpose: 'Use it for travel estimates, sports, logistics and kinematics homework. The calculator can find speed from distance and time, distance from speed and time, or time from distance and speed. Only the fields needed for the selected solve mode are read, so stale values in other fields do not block the result.',
    controls: 'Choose Solve for, then enter the two known quantities and their units. The default finds speed for 100 metres in 20 seconds. Press Calculate motion; Reset restores all defaults. Time must be positive, and the speed result is an average over the entered interval.',
    example: { code: 'Solve for: speed\n100 m / 20 s = 5 mps', walkthrough: 'Divide distance by elapsed time: 100 divided by 20 equals 5. With the selected units, the result is 5 metres per second. The same operation can return kilometres or miles by changing the speed unit.', alternate: 'Choose time and enter a distance of 150 km with a speed of 60 km/h. The result is 2.5 h, showing how compatible units simplify the arithmetic.' },
    output: 'The report identifies the solve target, the known values and the result with units. It includes the average-speed formula and relevant unit conversions. Copy and Download retain the calculation as plain text for later checking.',
    limits: 'The tool assumes constant average speed over the interval and does not model stops, acceleration, traffic or route geometry. A journey’s total distance divided by total time gives average speed, not necessarily the speed at every moment.',
    mistakes: 'Do not mix miles with hours and expect a result in km/h without conversion. Avoid using instantaneous speed when the problem asks for an average over a changing trip. Check that time is entered in minutes or hours rather than a clock timestamp.',
    workflow: 'Write down the unknown and the two given quantities, then choose the matching solve mode. Select consistent units, run the calculation and compare the result with a rough estimate. Keep the average-speed assumption beside the answer.',
    privacy: 'Travel and timing values are processed locally. Route details may be private, so reset the form and review reports before sharing them.',
    takeaways: ['100 m in 20 s gives an average speed of 5 m/s.', 'Speed, distance and time can each be solved.', 'Unit selections convert distance, time and speed as needed.', 'Only fields relevant to the selected mode are parsed.', 'The model assumes average speed, not a detailed journey.'],
    faq: [['Does it calculate instantaneous speed?', 'No. It uses average speed over the entered distance and time interval.'], ['Can I solve for time?', 'Yes. Enter distance and speed, then choose time as the solve target.'], ['Why are some inputs ignored?', 'Only the two values required by the selected formula are parsed. This avoids stale fields blocking a valid calculation.'], ['Can it include stops or traffic?', 'No. Use total distance and total elapsed time for an average that includes them.']],
    coverAlt: 'A route diagram showing distance divided by elapsed time to produce average speed', coverCaption: 'Average speed connects total distance and elapsed time with explicit units.'
  },
  {
    slug: 'acceleration-calculator', angle: 'constant acceleration from velocity change',
    intro: 'Acceleration describes how quickly velocity changes. The Acceleration Calculator uses a constant-acceleration model to find acceleration, initial velocity, final velocity or time. Signed values are supported so deceleration and motion along a chosen positive axis can be represented correctly.',
    purpose: 'Use it for basic kinematics, vehicle motion and physics worksheets. The equation a = (v2 - v1) / t is rearranged for the selected unknown. Velocity and acceleration units are selectable, while time is entered in seconds.',
    controls: 'Choose Solve for, enter initial velocity, final velocity, time and acceleration as needed, then select velocity and acceleration units. The default finds acceleration for a change from 0 to 10 m/s in 2 s. Run with Calculate acceleration; Reset restores the defaults.',
    example: { code: 'Initial velocity: 0 mps\nFinal velocity: 10 mps\nTime: 2 s\nAcceleration: 5 mps2', walkthrough: 'Subtract the initial velocity from the final velocity to get 10 m/s, then divide by 2 seconds. The acceleration is 5 m/s2. The positive sign means the velocity change points along the chosen positive direction.', alternate: 'Solve for final velocity with initial velocity 5 m/s, acceleration 2 m/s2 and time 3 s. The final velocity is 11 m/s.' },
    output: 'The report lists the solve target, velocity values, time and result with units. It states that acceleration is constant and shows the underlying velocity-change relation. Copy and Download preserve the signs and unit selections.',
    limits: 'The model does not handle changing acceleration, relativistic speeds or forces that vary during the interval. It also does not calculate displacement. A negative result is valid when the velocity change points opposite the chosen positive direction.',
    mistakes: 'Do not divide by zero time or solve for time with zero acceleration unless the velocity change is also handled consistently. Avoid mixing km/h and m/s in the subtraction. Keep the sign when converting a slowing object’s acceleration.',
    workflow: 'Choose a positive direction and write the initial and final velocities with signs. Select the unknown, enter the known values and units, then run the calculator. Compare the result with the direction of the velocity change.',
    privacy: 'Motion data remains in the browser. Test or vehicle measurements can be sensitive, so clear the form and review copied reports before sharing.',
    takeaways: ['A change from 0 to 10 m/s in 2 s gives 5 m/s2.', 'Four solve targets are supported.', 'Signed velocity and acceleration values are accepted.', 'Time must be positive.', 'The formula assumes constant acceleration.'],
    faq: [['Can acceleration be negative?', 'Yes. The sign shows direction relative to the chosen positive axis.'], ['What units can velocity use?', 'm/s, km/h, mph and ft/s.'], ['Does this calculate distance?', 'No. It calculates acceleration or one velocity/time variable from the velocity-change equation.'], ['Why must time be positive?', 'Elapsed time is a positive duration in this model; zero would make acceleration undefined.']],
    coverAlt: 'A velocity-time graph showing a straight slope from zero to ten metres per second in two seconds', coverCaption: 'Constant acceleration is the slope of a velocity-time graph.'
  },
  {
    slug: 'force-weight-calculator', angle: 'Newton’s second law and gravitational weight',
    intro: 'Force and weight problems share a simple structure but answer different questions. The Force & Weight Calculator offers F = ma for a general force and W = mg for gravitational weight. Alternate solve modes let you find mass, acceleration, force, weight or gravity from the relevant known values.',
    purpose: 'Use it for dynamics homework, load estimates and checks involving mass, acceleration or gravity. Force mode uses an acceleration that may be signed. Weight mode uses positive gravity and treats weight as a magnitude. The calculator reads only the mode’s relevant fields.',
    controls: 'Choose Calculation and Solve for, then enter the needed mass, acceleration, gravity or force. The default calculates force for 10 kg accelerating at 2 m/s2. Run with Calculate force or weight; Reset restores all defaults.',
    example: { code: 'Mode: force\n10 kg x 2 m/s2 = 20 N', walkthrough: 'Newton’s second law gives force equal to mass multiplied by acceleration. Ten kilograms times two metres per second squared equals twenty newtons. The sign of the acceleration determines the force direction relative to the reference.', alternate: 'Choose weight mode and solve for weight with mass 10 kg. Standard gravity gives 98.0665 N.' },
    output: 'The report states the chosen mode, formula, input values and result with SI units. Weight results identify the gravity used. Copy and Download retain the mode and assumptions so a force result is not mistaken for weight.',
    limits: 'Force mode assumes mass is constant and acceleration is the net acceleration. Weight mode uses gravitational acceleration and does not model apparent weight in an accelerating frame. The calculator does not combine multiple force vectors.',
    mistakes: 'Do not use a weight value as a generic force without identifying gravity and direction. Avoid entering grams when the field expects kilograms. Check the solve target before entering data, because fields from the other mode are intentionally ignored.',
    workflow: 'Decide whether the problem asks for net force or gravitational weight. Select the mode and unknown, enter SI values and run the calculation. Verify the direction and gravity before copying the result into a larger dynamics problem.',
    privacy: 'Mass and load values are calculated locally. Commercial or personal measurements should be cleared from a shared session and reviewed before reports are shared.',
    takeaways: ['10 kg at 2 m/s2 gives a force of 20 N.', '10 kg weighs 98.0665 N under standard gravity.', 'Force and weight modes use different formulas.', 'Solve modes cover mass, acceleration, force, weight and gravity.', 'The calculator does not combine vectors or model apparent weight.'],
    faq: [['What is the difference between force and weight?', 'Weight is the gravitational force on a mass. Force can arise from acceleration, contact, fields or other interactions.'], ['Can I solve for mass?', 'Yes. Choose mass as the solve target in the relevant mode.'], ['Can acceleration be negative?', 'Yes in force mode. The sign is relative to your chosen positive direction.'], ['Does weight mode model an elevator?', 'No. It uses gravitational weight W = mg, not apparent weight in an accelerating frame.']],
    coverAlt: 'A mass block on a surface and a suspended block showing force and weight formulas', coverCaption: 'Choosing the right formula prevents a general force calculation from being confused with weight.'
  },
  {
    slug: 'work-power-calculator', angle: 'mechanical work and average power',
    intro: 'Work transfers energy when a force acts through a displacement, while power describes how quickly that work is done. The Work & Power Calculator solves for work, power or time from force, distance and the other required values. Signed force, work and power are supported for a chosen direction.',
    purpose: 'Use it for lifting, pushing, machinery and energy-transfer checks. The calculator uses W = F d and P = W / t. It is useful when one quantity is unknown or when a mechanical result needs to be compared with a power rating.',
    controls: 'Choose Solve for and enter force, distance, work, power or time as needed. The default calculates work for 50 N applied over 3 m. Press Calculate work or power; Reset restores the defaults. Distance and time must be positive.',
    example: { code: 'Force: 50 N\nDistance: 3 m\nWork: 150 J', walkthrough: 'Multiply force by displacement in the force direction. Fifty newtons times three metres equals 150 joules. If the force points opposite the displacement, a negative force produces negative work under the chosen convention.', alternate: 'Solve for power using 150 J delivered in 3 s. The result is 50 W, meaning 50 joules of energy transfer each second.' },
    output: 'The report identifies the solve target, formula, known values and result with units. It states that power is work divided by time and retains signs. Copy and Download preserve the calculation and its directional convention.',
    limits: 'The model assumes a constant effective force along the displacement and uses average power over the entered time. It does not model varying force, friction losses or machine efficiency. Work and power are scalar in this simplified one-dimensional treatment.',
    mistakes: 'Do not multiply force by distance when they are perpendicular and expect nonzero work. Avoid using seconds in one part of the calculation and hours in another without conversion. Keep negative work signs when a force opposes displacement.',
    workflow: 'Choose a displacement direction and determine the force component along it. Select the unknown, enter compatible SI values and run the calculator. Compare the result with a manual estimate and retain the direction convention.',
    privacy: 'Work and power values are processed locally. Industrial or fitness data may be sensitive, so reset the form and review copied reports before sharing.',
    takeaways: ['50 N over 3 m does 150 J of work.', '150 J delivered in 3 s gives 50 W.', 'Work, power and time can each be solved.', 'Signed force and work preserve direction.', 'The model uses constant effective force and average power.'],
    faq: [['What is the formula for work?', 'In this one-dimensional model, work equals force multiplied by displacement in the force direction.'], ['How is power related to work?', 'Power equals work divided by the time over which it is done.'], ['Can work be negative?', 'Yes, when the force component opposes the displacement under the chosen sign convention.'], ['Does it include friction?', 'No. Enter the effective force or account for losses separately.']],
    coverAlt: 'A pushing force moving a block through three metres with work and power calculations', coverCaption: 'Work transfers energy; power states how quickly that transfer happens.'
  },
  {
    slug: 'momentum-impulse-calculator', angle: 'linear momentum and impulse from force or velocity change',
    intro: 'Momentum describes mass in motion, while impulse describes a change in momentum produced over time. The Momentum & Impulse Calculator handles both with p = m v and either J = F t or J = m change in velocity. The report states the selected method so the result can be checked against the problem.',
    purpose: 'Use it for collisions, sports, braking and force-time problems. The momentum mode needs mass and velocity. The impulse mode can use force and time or a known change in momentum. Signed velocities are accepted so opposite directions remain visible.',
    controls: 'Choose momentum or impulse, then choose the impulse method when needed. Enter mass, velocity, force, time or initial/final velocities as appropriate. The default calculates momentum for 2 kg moving at 3 m/s. Run with Calculate momentum or impulse; Reset restores defaults.',
    example: { code: 'Mass: 2 kg\nVelocity: 3 mps\nMomentum: 6 kg mps', walkthrough: 'Multiply mass by velocity. Two kilograms times three metres per second equals six kilogram metres per second. The direction is the velocity direction when mass is positive.', alternate: 'Choose impulse with the force method, 10 N for 2 s. The impulse is 20 N s. The same impulse corresponds to a momentum change of 20 kg m/s.' },
    output: 'The report identifies the selected quantity, method, inputs and result with units. Momentum and impulse units are shown explicitly. Copy and Download retain signs and the formula note for later review.',
    limits: 'The tool uses a one-dimensional scalar model and does not solve a complete collision with multiple bodies. It does not calculate energy loss or determine whether momentum is conserved in a system. Real impacts may involve rotation and deformation.',
    mistakes: 'Do not treat momentum as energy; they have different units and conservation rules. Avoid mixing initial and final velocity order in the change calculation. Check whether the impulse is given as force-time or as a momentum change.',
    workflow: 'Choose a positive direction and write velocities with signs. Select momentum or the appropriate impulse method, enter SI values and run the calculation. Verify that the units match kg m/s or N s as expected.',
    privacy: 'Motion and impact values remain in the browser. Test data may be sensitive, so clear the form and review reports before sharing them.',
    takeaways: ['2 kg at 3 m/s has momentum 6 kg m/s.', '10 N applied for 2 s gives impulse 20 N s.', 'Impulse equals change in momentum.', 'Signed velocities preserve direction.', 'The tool does not model a full multi-body collision.'],
    faq: [['What is momentum?', 'Momentum is mass multiplied by velocity in this one-dimensional model.'], ['What is impulse?', 'Impulse is force multiplied by time, equal to the change in momentum.'], ['Are momentum and energy the same?', 'No. They are different physical quantities with different units.'], ['Can velocity be negative?', 'Yes. Use a consistent positive direction and retain signs for all velocities.']],
    coverAlt: 'A moving mass and a force-time area showing momentum and impulse with matching units', coverCaption: 'Impulse connects a force applied over time to a change in momentum.'
  },
  {
    slug: 'kinetic-potential-energy-calculator', angle: 'kinetic, gravitational and elastic energy',
    intro: 'Mechanical energy can be stored in motion, height or a deformed spring. The Kinetic & Potential Energy Calculator supports all three common forms and reads only the inputs relevant to the selected mode. Each result includes its formula so the physical meaning remains clear.',
    purpose: 'Use it for mechanics homework, falling objects, springs and energy-conservation checks. Kinetic energy uses mass and velocity. Gravitational potential energy uses mass, gravity and height change. Elastic energy uses spring constant and displacement.',
    controls: 'Choose the energy type and enter the matching fields. The default calculates kinetic energy for 2 kg moving at 3 m/s. Press Calculate energy; Reset restores defaults. Gravitational mode includes a reference height, and elastic mode accepts signed displacement because energy depends on its square.',
    example: { code: 'Mode: kinetic\n0.5 x 2 kg x (3 m/s)^2 = 9 J', walkthrough: 'Square the velocity, multiply by mass and then by one half. Two times nine is eighteen, and half of eighteen is nine joules.', alternate: 'For gravitational mode, 2 kg raised 5 m under standard gravity gives 98.0665 J relative to a zero-metre reference.' },
    output: 'The report states the energy type, formula, inputs and result in joules. Gravitational mode reports the height change used. Copy and Download preserve the reference height and all assumptions needed to interpret the value.',
    limits: 'The kinetic calculation assumes a nonrelativistic point mass or a clearly defined translational model. Gravitational potential energy requires a chosen reference and approximately constant gravity. Elastic energy assumes an ideal spring obeying Hooke’s law.',
    mistakes: 'Do not forget to square velocity or spring displacement. Avoid using height above an unstated reference when comparing energy changes. Do not apply gravitational mode inputs to kinetic mode or vice versa.',
    workflow: 'Choose the energy form that matches the problem and define any reference height or spring displacement. Enter SI values, run the calculation and compare with a rough estimate. Keep the reference and mode with the result.',
    privacy: 'Energy calculations are local. Experimental or design data should be cleared from shared sessions and reviewed before copying.',
    takeaways: ['2 kg at 3 m/s has 9 J of kinetic energy.', '2 kg raised 5 m has 98.0665 J of gravitational energy at standard gravity.', 'Elastic energy uses 0.5kx2.', 'Only the selected mode’s fields are parsed.', 'Reference height and ideal-model assumptions matter.'],
    faq: [['Which energy types are supported?', 'Kinetic, gravitational potential and ideal elastic spring energy.'], ['Why is there a reference height?', 'Gravitational potential energy is defined relative to a chosen zero level; only height changes are physically meaningful.'], ['Can spring displacement be negative?', 'Yes. The energy depends on displacement squared.'], ['Does it check energy conservation?', 'No. It calculates one energy component; compare components yourself using a consistent model.']],
    coverAlt: 'A moving object, raised mass and compressed spring showing three mechanical energy formulas', coverCaption: 'Different energy forms require different inputs and assumptions.'
  },
  {
    slug: 'free-fall-calculator', angle: 'free-fall time, velocity and distance',
    intro: 'Free fall is a useful constant-acceleration model in which gravity acts without air resistance. The Free Fall Calculator uses a positive-downward convention and can find fall time, final velocity or distance. It also accepts an initial velocity, including a negative value for upward motion.',
    purpose: 'Use it for dropped-object estimates, introductory physics and checking kinematic equations. The calculator chooses the physically valid nonnegative time root when time is unknown. Its report states that air resistance is ignored, which is the most important limitation for real falls.',
    controls: 'Choose Solve for, then enter height or distance, time, gravity and initial downward velocity as needed. The default finds fall time for a 20 m drop from rest under standard gravity. Run with Calculate free fall; Reset restores defaults.',
    example: { code: 'Height: 20 m\nInitial velocity: 0 mps\nGravity: 9.80665 mps2\nFall time: about 2.019 s', walkthrough: 'From rest, distance equals one half gravity times time squared. Solving for time gives the square root of twice the height divided by gravity. For 20 m, the time is about 2.019 seconds.', alternate: 'Solve for final velocity using the same height. The velocity is about 19.799 m/s downward.' },
    output: 'The report lists the solve target, known values and result with units. It states the positive-downward sign convention and no-air-resistance assumption. Copy and Download retain the formula and initial-velocity interpretation.',
    limits: 'The model ignores drag, buoyancy, wind, rotation and changes in gravity with altitude. It assumes the object travels along the chosen one-dimensional path. For a thrown object, the selected root must still correspond to the physical event described.',
    mistakes: 'Do not use a negative height for a downward drop or forget the sign of an upward initial velocity. Avoid applying the result to a feather, parachute or high-speed object without considering drag. Keep gravity units in m/s2.',
    workflow: 'Choose downward as positive and decide whether the object starts from rest or with upward/downward velocity. Select the unknown, enter SI values and run the calculator. Check the time root against the event described.',
    privacy: 'Fall calculations run locally. Measurements from private tests should be cleared and copied reports reviewed before sharing.',
    takeaways: ['A 20 m drop from rest takes about 2.019 s under standard gravity.', 'Time, final velocity and distance can be solved.', 'Positive direction is downward.', 'Negative initial velocity represents upward motion.', 'Air resistance and altitude effects are ignored.'],
    faq: [['Does this include air resistance?', 'No. It uses an ideal free-fall model with constant gravity.'], ['Can the object start moving upward?', 'Yes. Enter a negative initial velocity under the positive-downward convention.'], ['Why can there be two time roots?', 'A quadratic equation can describe a later return to the same height. The tool selects the physically valid nonnegative root for the fall.'], ['Can I use it for a parachute?', 'Not reliably. Drag becomes a major force and requires a different model.']],
    coverAlt: 'A falling object with distance, velocity and time arrows under standard gravity', coverCaption: 'Free fall is a constant-acceleration model with an explicit downward sign convention.'
  },
  {
    slug: 'centripetal-force-calculator', angle: 'circular motion force, radius, speed and mass',
    intro: 'An object moving in a circle needs a force directed toward the centre even when its speed is constant. The Centripetal Force Calculator uses F = m v2 / r and can solve for force, radius, speed or mass. The result describes the required net inward force under the stated circular-motion model.',
    purpose: 'Use it for turns, rotating equipment, orbits in a simplified context and circular-motion homework. The calculator keeps speed as a nonnegative magnitude and radius as a positive distance. Mass and radius can also be found when the other quantities are known.',
    controls: 'Choose Solve for and enter mass, speed, radius or force as required. The default finds force for 2 kg moving at 10 m/s around a 5 m radius. Run with Calculate centripetal force; Reset restores defaults.',
    example: { code: 'Mass: 2 kg\nSpeed: 10 mps\nRadius: 5 m\nCentripetal force: 40 N', walkthrough: 'Square the speed to get 100, multiply by mass to get 200 and divide by radius 5. The required inward force is 40 newtons.', alternate: 'Solve for radius using force 40 N, mass 2 kg and speed 10 m/s. Rearranging the equation gives r = mv2/F = 5 m.' },
    output: 'The report states the selected solve target, formula, inputs and result with units. It notes that the force points toward the centre. Copy and Download preserve the circular-motion assumptions and values.',
    limits: 'The tool assumes a circular path, constant speed magnitude and a net centripetal force supplied by some real interaction. It does not identify whether friction, tension, gravity or another force provides that requirement. At high speeds or small radii, other effects may matter.',
    mistakes: 'Do not forget to square speed. Avoid using diameter as radius. Do not treat centripetal force as an extra force in a free-body diagram; it is the name for the net inward requirement.',
    workflow: 'Identify the circle’s radius and the object’s speed magnitude, then choose the unknown. Enter SI values, run the calculator and verify which physical interaction supplies the inward force. Keep the report with the free-body reasoning.',
    privacy: 'Circular-motion data is processed locally. Vehicle or machine test values should be cleared and reviewed before sharing.',
    takeaways: ['2 kg at 10 m/s in a 5 m circle requires 40 N.', 'Four solve targets are supported.', 'Speed is squared in the formula.', 'Radius must be positive and is not diameter.', 'The force points toward the centre.'],
    faq: [['What provides centripetal force?', 'It depends on the situation: tension, friction, gravity or another net inward force.'], ['Can I use speed in km/h?', 'Convert it to m/s first for the SI calculation.'], ['Is centripetal force an extra force?', 'No. It describes the net inward force required by circular motion.'], ['Why does radius matter?', 'A smaller radius requires a larger inward force for the same mass and speed.']],
    coverAlt: 'A circular path with velocity tangent and centripetal force directed toward the centre', coverCaption: 'Circular motion requires a net inward force proportional to speed squared.'
  },
  {
    slug: 'pendulum-calculator', angle: 'small-angle simple-pendulum period',
    intro: 'A simple pendulum’s period depends on its length and local gravity, not on the mass of its bob in the ideal model. The Pendulum Calculator uses T = 2 pi sqrt(L/g) and can solve for period, length or gravity. Its report makes the small-angle and negligible-drag assumptions explicit.',
    purpose: 'Use it for classroom experiments, clock mechanisms and checks involving pendulum timing. The calculator works with length in metres, gravity in m/s2 and period in seconds. It is a model for a point-like bob on a massless string or rod under small oscillations.',
    controls: 'Choose Solve for and enter length, gravity or period as needed. The default finds the period of a one-metre pendulum under standard gravity. Run with Calculate pendulum; Reset restores defaults. All required values must be positive.',
    example: { code: 'Length: 1 m\nGravity: 9.80665 mps2\nPeriod: about 2.006 s', walkthrough: 'Divide length by gravity, take the square root and multiply by 2 pi. For a one-metre pendulum near Earth’s surface, one complete oscillation takes about 2.006 seconds.', alternate: 'Solve for length using a period of 2 s and standard gravity. Rearranging gives L = g(T/2pi)^2, approximately 0.994 m.' },
    output: 'The report shows the selected solve target, formula, inputs and result with units. It states the small-angle assumption and ignores bob mass. Copy and Download retain those limitations beside the number.',
    limits: 'The simple-pendulum equation becomes less accurate at large swing angles. It neglects string mass, bob size, air resistance, pivot friction and a nonuniform gravitational field. A physical pendulum requires a different moment-of-inertia model.',
    mistakes: 'Do not include bob mass in the ideal simple-pendulum period formula. Avoid using degrees in the period formula; the 2 pi factor already represents a full oscillation in radians. Check whether the measured period is one swing or a full back-and-forth cycle.',
    workflow: 'Confirm the motion is a small-angle simple pendulum and decide whether the measured time is one period. Enter positive SI values, select the unknown and run the calculator. Compare repeated trials before relying on an experimental period.',
    privacy: 'Pendulum measurements are processed locally. Clear the form before sharing a device and review copied experiment data before publication.',
    takeaways: ['A 1 m pendulum has a period of about 2.006 s under standard gravity.', 'Period, length and gravity can be solved.', 'Bob mass does not appear in the ideal formula.', 'The model assumes small oscillations.', 'Large angles and physical-pendulum effects are not modeled.'],
    faq: [['Does the bob’s mass affect period?', 'Not in the ideal simple-pendulum model used here.'], ['What is a period?', 'The time for one complete back-and-forth oscillation.'], ['Is the formula accurate for large swings?', 'No. The small-angle approximation becomes less accurate as the swing angle increases.'], ['Can I solve for gravity?', 'Yes. Enter length and period, then choose gravity as the solve target.']],
    coverAlt: 'A simple pendulum swinging through a small angle with length, gravity and period labels', coverCaption: 'The ideal pendulum period depends on length and gravity under the small-angle assumption.'
  },
  {
    slug: 'mechanical-advantage-calculator', angle: 'ideal advantage for levers, ramps and pulleys',
    intro: 'Mechanical advantage describes how a simple machine changes the relationship between load and effort. The Mechanical Advantage Calculator supports general load/effort, lever arms, inclined planes and pulley strands. It reports ideal advantage, before friction and deformation are considered.',
    purpose: 'Use it to compare simple machines, check textbook ratios and understand how distance is traded for force. Each mode has its own formula and only reads the fields relevant to that machine. The result is dimensionless and does not by itself predict efficiency.',
    controls: 'Choose a machine mode and enter the corresponding forces, arms, lengths or strand count. The default lever mode uses a 2 m effort arm and 0.5 m load arm. Run with Calculate advantage; Reset restores the defaults.',
    example: { code: 'Mode: lever\nEffort arm: 2 m\nLoad arm: 0.5 m\nMechanical advantage: 4', walkthrough: 'Divide the effort arm by the load arm. Two divided by one half equals four, meaning the ideal lever can balance four times the effort force as load.', alternate: 'For an inclined plane, a 10 m slope rising 2 m has ideal mechanical advantage 5. Friction lowers the real advantage.' },
    output: 'The report identifies the machine mode, formula, relevant dimensions or forces and dimensionless advantage. It notes that friction and losses are ignored. Copy and Download keep the mode and assumptions with the result.',
    limits: 'The calculator assumes ideal rigid machines and massless, frictionless ropes where relevant. It does not calculate efficiency, safe working load or stress. Lever advantage depends on perpendicular arm distances, and a pulley count must represent supporting strands rather than total wheels.',
    mistakes: 'Do not mix effort arm and load arm in the lever formula. Avoid using a pulley’s total wheel count as supporting strands. Remember that ideal advantage greater than one usually means the effort moves through a greater distance.',
    workflow: 'Choose the machine that matches the problem and identify its relevant dimensions or forces. Enter positive values, run the calculator and check whether the result makes physical sense. Pair the ideal advantage with an efficiency estimate only when justified.',
    privacy: 'Machine dimensions and loads are calculated locally. Equipment data should be cleared from shared sessions and copied reports reviewed before sharing.',
    takeaways: ['A 2 m effort arm and 0.5 m load arm give ideal MA 4.', 'Four machine modes are supported.', 'Mechanical advantage is dimensionless.', 'Friction and deformation are ignored.', 'Pulley mode counts supporting strands, not wheels.'],
    faq: [['What does mechanical advantage mean?', 'It is the ratio that relates load to effort, or the relevant geometry for an ideal simple machine.'], ['Does MA greater than one create energy?', 'No. It trades a smaller effort for a greater movement distance, before losses.'], ['What counts as a supporting strand?', 'A rope segment that supports the moving pulley or load and shares its tension.'], ['Does the tool include friction?', 'No. Results are ideal values.']],
    coverAlt: 'A lever, inclined plane and pulley system each showing an ideal mechanical-advantage ratio', coverCaption: 'Ideal mechanical advantage describes geometry and force ratios before real losses.'
  },
  {
    slug: 'density-calculator', angle: 'density, mass and volume from rho = m/V',
    intro: 'Density is a practical way to describe how much mass occupies a given volume. The Density Calculator uses rho = m / V and can solve for density, mass or volume. It keeps the calculation in SI units so the result can be transferred directly into fluid, material or buoyancy work.',
    purpose: 'Use it for material identification checks, laboratory data, packing estimates and fluid calculations. The calculator accepts mass in kilograms and volume in cubic metres. If a source uses another unit, convert it first so the formula’s unit basis stays clear.',
    controls: 'Choose Solve for and enter the two known values. The default finds density for 10 kg occupying 2 m3. Press Calculate density; Reset restores defaults. Volume and a density solved for must be positive.',
    example: { code: 'Mass: 10 kg\nVolume: 2 m3\nDensity: 5 kg/m3', walkthrough: 'Divide mass by volume. Ten kilograms divided by two cubic metres gives five kilograms per cubic metre. The result is a density, not a total mass.', alternate: 'Solve for mass using density 1000 kg/m3 and volume 0.01 m3. The mass is 10 kg.' },
    output: 'The report states the solve target, density equation, inputs and result with units. Copy and Download retain the unit labels so the value can be checked against material data or used in another formula.',
    limits: 'The tool assumes a uniform substance or a meaningful average density. It does not account for porosity, mixtures, temperature or compressibility. Very small volumes require compatible units to avoid rounding or entry errors.',
    mistakes: 'Do not enter litres directly into a cubic-metre field without conversion. Avoid reporting density without kg/m3 units. Check whether the volume describes the material itself or only the surrounding container.',
    workflow: 'Convert mass and volume to kg and m3, then choose the unknown. Run the calculator and compare the result with a reasonable material range. Record whether the value is a measured average or a material reference.',
    privacy: 'Mass and volume data remain in the browser. Proprietary material data should be cleared and reviewed before reports are shared.',
    takeaways: ['10 kg in 2 m3 gives a density of 5 kg/m3.', 'Density, mass and volume can be solved.', 'The calculation uses kg, m3 and kg/m3.', 'Volume must be positive.', 'The model assumes uniform or meaningful average density.'],
    faq: [['What units does the calculator use?', 'Mass in kg, volume in m3 and density in kg/m3.'], ['Can I enter litres?', 'Convert litres to cubic metres first. One litre equals 0.001 m3.'], ['Can density be negative?', 'No. Mass and volume in this physical model produce a positive density.'], ['Does it identify a material?', 'It calculates density; identification requires comparison with reliable reference data.']],
    coverAlt: 'A mass block inside a measured volume with density calculated as mass divided by volume', coverCaption: 'Density connects mass and volume only when their units are consistent.'
  },
  {
    slug: 'hydrostatic-pressure-calculator', angle: 'gauge pressure from fluid depth',
    intro: 'A fluid at rest produces pressure that increases with depth. The Hydrostatic Pressure Calculator uses p = rho g h to find gauge pressure, depth, density or gravity. The result excludes atmospheric pressure, which must be added separately when absolute pressure is required.',
    purpose: 'Use it for water columns, dams, tanks, diving estimates and introductory fluid mechanics. The calculator uses pascals, metres, kilograms per cubic metre and metres per second squared. It helps connect depth and fluid density to the pressure a container or submerged surface experiences.',
    controls: 'Choose Solve for and enter the other three quantities. The default calculates gauge pressure for water at 10 m depth under standard gravity. Run with Calculate pressure; Reset restores defaults. Depth and density must be positive.',
    example: { code: 'Density: 1000 kg/m3\nGravity: 9.80665 mps2\nDepth: 10 m\nGauge pressure: 98066.5 Pa', walkthrough: 'Multiply density, gravity and depth. One thousand times 9.80665 times ten equals 98066.5 pascals, about 98.07 kPa. This is the pressure due to the water column.', alternate: 'To obtain absolute pressure, add local atmospheric pressure. The calculator’s gauge result alone is not the total pressure.' },
    output: 'The report shows the selected solve target, hydrostatic formula, inputs and result with units. It explicitly labels pressure as gauge. Copy and Download retain that reference and the fluid-density assumption.',
    limits: 'The model assumes a static fluid of constant density and uniform gravity. It does not model flow, waves, compressibility or pressure loss in pipes. For gases, density may vary significantly with pressure and temperature.',
    mistakes: 'Do not add atmospheric pressure twice or forget to add it when absolute pressure is required. Avoid using depth in centimetres with density in kg/m3 without conversion. Check whether a specified pressure is gauge or absolute before solving for depth.',
    workflow: 'Confirm the fluid density and whether the target is gauge or absolute pressure. Convert depth to metres, select the unknown and run the calculator. Add atmospheric pressure only when the problem explicitly asks for absolute pressure.',
    privacy: 'Fluid measurements are processed locally. Tank and process data may be sensitive, so reset the form and review reports before sharing.',
    takeaways: ['Water at 10 m depth gives 98066.5 Pa gauge pressure.', 'Pressure, depth, density and gravity can be solved.', 'The formula is p = rho g h.', 'Gauge pressure excludes atmospheric pressure.', 'The model assumes a static, constant-density fluid.'],
    faq: [['Is the result absolute pressure?', 'No. It is gauge pressure caused by the fluid column.'], ['How do I get absolute pressure?', 'Add the local atmospheric pressure to the gauge result.'], ['Can I solve for depth?', 'Yes. Choose depth as the solve target and provide pressure, density and gravity.'], ['Does it apply to flowing water?', 'No. It is a hydrostatic model for fluid at rest.']],
    coverAlt: 'A water column with depth, density and gravity labels producing gauge pressure at the bottom', coverCaption: 'Hydrostatic gauge pressure grows with fluid density, gravity and depth.'
  },
  {
    slug: 'buoyancy-calculator', angle: 'Archimedes’ principle and displaced volume',
    intro: 'A submerged object experiences an upward buoyant force equal to the weight of the fluid it displaces. The Buoyancy Calculator uses Fb = rho g V and can solve for force, displaced volume or fluid density. It assumes the stated volume is actually submerged.',
    purpose: 'Use it for floating and submerged objects, boat displacement, laboratory measurements and fluid-mechanics checks. The calculator uses newtons, cubic metres, kilograms per cubic metre and standard or supplied gravity. It reports the upward force magnitude.',
    controls: 'Choose Solve for and enter the other required values. The default finds buoyant force for 0.01 m3 of water displaced under standard gravity. Run with Calculate buoyancy; Reset restores defaults. Volume and density must be positive.',
    example: { code: 'Density: 1000 kg/m3\nGravity: 9.80665 mps2\nVolume: 0.01 m3\nBuoyant force: 98.0665 N', walkthrough: 'Multiply fluid density by gravity and displaced volume. One thousand times 9.80665 times 0.01 equals 98.0665 newtons upward.', alternate: 'Solve for displaced volume using force 98.0665 N and water density. The result is 0.01 m3, or 10 litres.' },
    output: 'The report identifies the solve target, Archimedes formula, inputs and upward force or alternative result. Copy and Download preserve the fluid density, gravity and submerged-volume assumption.',
    limits: 'The calculator assumes a uniform fluid and fully submerged displaced volume. It does not determine whether an object floats, calculate stability or model partial submersion. Air buoyancy, surface tension and fluid motion are ignored.',
    mistakes: 'Do not use the object’s total volume when only part is submerged. Avoid using object density instead of fluid density in the buoyant-force formula. Remember that buoyant force is upward and must be compared with weight using the same sign convention.',
    workflow: 'Identify the fluid density and actual displaced volume, then choose the unknown. Enter SI values and run the calculator. For a floating object, compare buoyant force with weight and verify the submerged fraction separately.',
    privacy: 'Buoyancy and displacement data are processed locally. Vessel or experimental measurements should be cleared and reviewed before sharing.',
    takeaways: ['0.01 m3 of water produces 98.0665 N of buoyancy.', 'Force, volume and density can be solved.', 'Archimedes’ principle uses displaced fluid weight.', 'The stated volume is assumed fully submerged.', 'Floating stability and partial submersion are not modeled.'],
    faq: [['What determines buoyant force?', 'Fluid density, gravity and the volume of fluid displaced.'], ['Does the object’s density enter the formula?', 'Not directly. The object’s weight and submerged fraction determine whether it floats or sinks.'], ['Can I calculate partial submersion?', 'Use the actual displaced volume, which may be only part of the object’s total volume.'], ['Is buoyant force always upward?', 'Yes, in the usual gravity field represented by this model.']],
    coverAlt: 'A submerged cube displacing fluid with an upward buoyant-force arrow', coverCaption: 'Buoyancy equals the weight of the fluid displaced by the submerged volume.'
  },
  {
    slug: 'ohms-law-calculator', angle: 'DC voltage, current, resistance and power',
    intro: 'Ohm’s law links voltage, current and resistance in a DC resistive circuit. The Ohm’s Law Calculator uses V = I R and P = V I to solve for voltage, current, resistance or power. It keeps the circuit model explicit and rejects nonpositive resistance.',
    purpose: 'Use it for basic circuits, component checks, power estimates and classroom problems. The calculator can find the unknown electrical quantity from the relevant known values. It assumes a resistive DC circuit rather than an AC impedance or nonlinear device.',
    controls: 'Choose Solve for and enter voltage, current, resistance or power as needed. The default finds current for 12 V across 6 ohms. Run with Calculate electrical value; Reset restores defaults. Resistance must be greater than zero.',
    example: { code: 'Voltage: 12 V\nResistance: 6 ohm\nCurrent: 2 A\nPower: 24 W', walkthrough: 'Divide voltage by resistance to obtain current: 12 divided by 6 equals 2 amperes. Multiplying voltage by current gives power of 24 watts.', alternate: 'Solve for voltage using current 2 A and resistance 6 ohm. Voltage is 12 V, showing the same relationship in reverse.' },
    output: 'The report states the solve target, Ohm’s-law or power formula, inputs and result with units. Power is included when voltage and current are available. Copy and Download retain the circuit assumptions and values.',
    limits: 'The tool assumes DC, constant resistance and an ideal two-terminal component. It does not model AC phase, capacitors, inductors, internal source resistance or temperature-dependent resistance. Real circuits require appropriate safety and component ratings.',
    mistakes: 'Do not mix millivolts with amperes without converting to volts. Avoid using resistance in kilohms while current is in amperes and expecting amps. Never rely on a calculator to replace electrical safety procedures.',
    workflow: 'Draw or describe the simple resistive circuit, convert all values to volts, amperes and ohms, then select the unknown. Run the calculation and compare the power with the component rating. Retain the circuit assumptions with the result.',
    privacy: 'Circuit values are calculated locally and are not uploaded. Proprietary designs should be cleared from shared sessions and reports reviewed before sharing.',
    takeaways: ['12 V across 6 ohms gives 2 A and 24 W.', 'Four solve targets are supported.', 'Resistance must be greater than zero.', 'The model is a DC resistive circuit.', 'AC impedance and component safety ratings are outside the tool.'],
    faq: [['What is Ohm’s law?', 'For a resistive DC circuit, voltage equals current multiplied by resistance.'], ['Can it calculate power?', 'Yes. Power equals voltage multiplied by current.'], ['Does it handle AC circuits?', 'No. It does not model reactance, impedance or phase.'], ['Why must resistance be positive?', 'A passive resistive value in this model must be greater than zero; zero would make current or power calculations undefined.']],
    coverAlt: 'A simple DC circuit with a voltage source and resistor showing V equals I times R', coverCaption: 'Ohm’s law applies to a DC resistive model with consistent electrical units.'
  },
  {
    slug: 'series-parallel-resistance-calculator', angle: 'series, parallel and missing-resistor networks',
    intro: 'Resistors combine differently in series and parallel. The Series & Parallel Resistance Calculator handles a list of positive resistor values, reports equivalent resistance or solves for one missing resistor. It supports up to 100 entries and keeps the selected resistance unit visible.',
    purpose: 'Use it for circuit design checks, homework and quick network simplification. Series resistance is the sum of values. Parallel resistance uses the reciprocal-sum rule. Missing-resistor mode works backward from a target equivalent resistance.',
    controls: 'Choose equivalent or missing, select series or parallel and enter comma-separated resistor values. The default parallel example uses 6 and 3 ohms. Press Calculate resistance; Reset restores defaults. In missing mode, enter all known resistors and the target value.',
    example: { code: 'Mode: parallel\nResistors: 6, 3 ohm\nEquivalent resistance: 2 ohm', walkthrough: 'For parallel resistors, add the reciprocals: 1/6 + 1/3 = 1/2. The reciprocal of that sum is 2 ohms. The result is smaller than the smallest individual resistor.', alternate: 'For the same values in series, 6 + 3 gives 9 ohms.' },
    output: 'The report identifies the connection, solve target, unit, resistor list and result. Missing mode shows the known equivalent and solved resistor. Copy and Download preserve the list so the network can be reconstructed later.',
    limits: 'The calculator models one simple series or parallel group, not a mixed network with nested combinations. It ignores tolerance, power rating and temperature coefficient. Parallel results assume ideal independent branches between the same two nodes.',
    mistakes: 'Do not add parallel resistances directly. Avoid entering zero or negative resistor values. In missing mode, a parallel target must be smaller than the known equivalent and leave a positive missing value.',
    workflow: 'Identify whether the group is purely series or parallel and list every resistor in the same unit. Choose equivalent or missing, run the calculation and check the result against expected series and parallel bounds. For mixed networks, reduce one subgroup at a time.',
    privacy: 'Circuit values are processed locally. Proprietary designs should be cleared from shared sessions and copied reports reviewed before sharing.',
    takeaways: ['6 ohms and 3 ohms in parallel equal 2 ohms.', 'The same resistors in series equal 9 ohms.', 'Equivalent or one missing resistor can be solved.', 'Up to 100 positive resistor values are supported.', 'Mixed networks require subgroup-by-subgroup reduction.'],
    faq: [['How do parallel resistors combine?', 'Add their reciprocals, then take the reciprocal of the sum.'], ['Can I solve for a missing resistor?', 'Yes. Enter known resistors and a target equivalent in the same unit.'], ['What if there are 100 resistors?', 'The calculator accepts up to 100 entries; larger lists are rejected for clarity and performance.'], ['Does it handle a mixed network?', 'Not directly. Simplify one pure series or parallel subgroup at a time.']],
    coverAlt: 'Two resistor networks showing six and three ohms in series and parallel with different equivalent values', coverCaption: 'Series and parallel connections use different equivalent-resistance rules.'
  }
];

const content = Object.fromEntries(entries.map((entry) => [entry.slug, entry]));
const contentSlugs = Object.keys(content).sort();
const registrySlugs = physics.map((tool) => tool.slug).sort();
if (JSON.stringify(contentSlugs) !== JSON.stringify(registrySlugs)) throw new Error('Physics guide content and registry slugs do not match.');
if (entries.length !== 30) throw new Error('Expected exactly 30 physics guide definitions.');

const yamlString = (value) => JSON.stringify(String(value));
const paragraphs = (items) => items.join('\n\n');

function buildGuide(slug) {
  const tool = bySlug.get(slug);
  const page = toolpages[slug];
  const data = content[slug];
  const guideName = tool.name.charAt(0).toLowerCase() + tool.name.slice(1).replace(/&/g, 'and');
  const metaTitle = 'Physics ' + tool.name + ' Guide';
  const metaDescription = 'A worked ' + guideName + ' guide with ' + data.angle + ', assumptions and a practical checklist.';
  if (metaTitle.length > 60 || metaDescription.length > 160) throw new Error('Guide metadata is too long for ' + slug + '.');
  const intro = data.intro.replace(tool.name, '[' + tool.name + '](/' + slug + '/)');
  const checklist = [
    'Confirm that the problem is about ' + data.angle + '.',
    'Check every given value and unit against the original source.',
    'Choose a consistent unit system before calculating.',
    'Review the formula and assumptions shown with the result.',
    'Compare the answer with a rough manual estimate.',
    'Save the report with its units and reference conditions.'
  ];
  const frontmatter = `---
title: ${yamlString(tool.name + ': ' + data.angle)}
metaTitle: ${yamlString(metaTitle)}
metaDescription: ${yamlString(metaDescription)}
primaryKeyword: ${yamlString(page.primaryKeyword)}
relatedTerms:
${page.relatedTerms.map((term) => '  - ' + yamlString(term)).join('\n')}
description: ${yamlString(page.description)}
date: 2026-11-29
categories:
  - "Physics"
cover: assets/img/blog/${slug}/hero.svg
coverAlt: ${yamlString(data.coverAlt)}
coverCaption: ${yamlString(data.coverCaption)}
takeaways:
${data.takeaways.map((item) => '  - ' + yamlString(item)).join('\n')}
faq:
${data.faq.map(([q, a]) => '  - q: ' + yamlString(q) + '\n    a: ' + yamlString(a)).join('\n')}
draft: false
---`;
  const body = `${intro}

## What this tool is for

${data.purpose}

This ${page.primaryKeyword} guide explains the inputs, formula, assumptions and result so the calculation can be repeated and checked.

Related concepts in this guide include ${page.relatedTerms.join(', ')}. Keeping those ideas connected to the main calculation helps explain what the result means beyond the arithmetic and gives you useful search terms for deeper study.

## Inputs and defaults

${data.controls}

The page uses the same local calculator layout as the rest of the toolkit: clearly labelled inputs on the left, a readable report on the right, and Copy and Download actions beneath the result. Only fields relevant to the selected calculation are used, which keeps alternate solve modes from interfering with one another.

Before entering a value, identify what is given and what the question asks for. Write the expected unit beside the answer, then compare it with the report label. This short pause catches swapped quantities, stale inputs and unit mismatches before they become part of a longer calculation.

## Worked example

\`\`\`text
${data.example.code}
\`\`\`

${data.example.walkthrough}

${data.example.alternate}

<figure>
  <img src="/assets/img/blog/${slug}/example.svg" alt="Worked example for the ${tool.name.replace(/"/g, '&quot;')}, showing representative inputs and the report layout" width="1200" height="675" loading="lazy">
  <figcaption>${data.coverCaption}</figcaption>
</figure>

## Reading the result

${data.output}

The report is plain text by design. That keeps units, labels, formulas and assumptions together when the result is copied into a worksheet, lab note or engineering log. Read the full report rather than only the final number, because the supporting lines explain how the answer was produced.

After a successful run, check that every supporting line uses the input you intended. A report with consistent intermediate values is easier to trust, explain and reuse than an isolated answer with no visible reasoning. If a copied report will be read by someone else, keep the formula and unit notes attached.

## Assumptions and limits

${data.limits}

A calculator can be arithmetically correct while the physical model is unsuitable for a particular sample or task. Check the assumptions against the problem statement, the source of the data and the precision required before using the result for a decision.

Distinguish exact values given in the question from assumptions introduced during the calculation. When the source data has limited precision, avoid treating every displayed decimal as experimentally meaningful. If another tool gives a different answer, first check that both calculations represent the same quantity, reference condition and unit basis.

For a final check, state the answer in one sentence with its unit and name the assumption that would matter most if it were false. Then verify that the report and your written conclusion say the same thing.

## Common mistakes

${data.mistakes}

When an answer surprises you, verify the input unit, solve target and written formula before changing any setting. A second manual calculation is often the fastest way to locate the real problem, especially when two nearby unit choices look similar.

## Browser use and privacy

The [${tool.name}](/${slug}/) runs entirely in the browser. Inputs are processed locally, no account is required and the page does not upload the calculation to a server.

${data.privacy}

## A practical workflow

${data.workflow}

Keep a short record of the inputs, selected mode and assumptions beside the result. If the calculation is repeated later, that record will explain whether a difference came from a changed value, a changed unit or a different interpretation of the problem.

<figure>
  <img src="/assets/img/blog/${slug}/workflow.svg" alt="Workflow for using the ${tool.name.replace(/"/g, '&quot;')} with input checks and report review" width="1200" height="675" loading="lazy">
  <figcaption>A reliable result comes from checking the inputs, the model assumptions and the final report together.</figcaption>
</figure>

## Preflight checklist

${checklist.map((item) => '- ' + item).join('\n')}

Before closing the page, record the exact solve target, source units, destination units and any reference condition used. A useful note should let another person reproduce the result without guessing which option was selected or which gravity, temperature or density was assumed. Include the formula in your own notes as well as the final value, because the formula is often the quickest way to detect a unit mistake.

Treat the report as a checked intermediate step, not as proof that the whole problem is solved. If the answer feeds a larger calculation, carry its unit and assumption forward explicitly. When the result differs from an expected range, revisit the original source before changing the formula or rounding. This documentation habit is especially valuable for repeated measurements, shared projects and calculations that will be reviewed later.`;
  const wordCount = (body.replace(/<[^>]+>/g, ' ').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
  return { markdown: frontmatter + '\n\n' + body + '\n', wordCount };
}

const postDir = path.join(root, 'src/blog/posts');
fs.mkdirSync(postDir, { recursive: true });
const counts = [];
const invalid = [];
for (const slug of contentSlugs) {
  const result = buildGuide(slug);
  fs.writeFileSync(path.join(postDir, slug + '.md'), result.markdown);
  counts.push(slug + '=' + result.wordCount);
  if (result.wordCount < 1000 || result.wordCount > 1300) invalid.push(slug + ' has ' + result.wordCount + ' body words');
}
console.log('Generated ' + entries.length + ' physics guides.');
console.log('Body word counts: ' + counts.join(', '));
if (invalid.length) throw new Error(invalid.join('; ') + '. Expected 1000-1300.');
