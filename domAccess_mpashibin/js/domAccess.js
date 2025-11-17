// Author: Mady Pashibin
// Date: 4/15/24
// Practice using various document access techniques in JavaScript

class MyDOMAccess {

	//
	// Add 1, 2, 3, and 4 tab button images to left of soldier pic.
	//

	createTabImages(soldierPic) {

		// ****************************************************************
		//
		// Add 1, 2, 3, and 4 tab button images to left of soldier pic.
		//
		// ****************************************************************
		
		// Create div#imageTabs using the setAttribute() method to set the 
		// 'id' attribute and then store the reference to div#imageTabs in 
		// a variable named imageTabsDiv

		let imageTabsDiv = document.createElement('div');
		imageTabsDiv.setAttribute('id', 'imageTabs');
		
		// Create four images that display the following images from the 
		// images/pics folder: imageTab01.png, imageTab02.png, imageTab03.png,
		// and imageTab04.png.  Store the references to the new image elements
		// in variables named tab01, tab02, tab03, and tab04.
		//
		// Use the shorthand way accessing the attribute
		// as an object property to set the 'src' attribute for each image.
		//
		// Following each image tag, except the last one, create a <br> tag.
		
		for (let i = 1; i <= 4; i++) {
			let tabImg = document.createElement('img');
			tabImg.src = `images/pics/imageTab0${i}.png`;
			imageTabsDiv.appendChild(tabImg);
			
		// create a reference to a <br> tag - note that you will need to 
		// consider creating more than one reference here...

			if (i < 4) {
					let br = document.createElement('br');
					imageTabsDiv.appendChild(br);
			}
	}
		
		// append these tab images and br's to div#imageTabs
		
		soldierPic.parentNode.insertBefore(imageTabsDiv, soldierPic);
		
		// Add div#imageTabs as a child of aside#primaryPic
		
		soldierPic.parentNode.appendChild(imageTabsDiv);
		
		// Position div#imageTabs as shown in the final result screen shot 
		// using absolute positioning- dynamically alter this element's 
		// styles to do this
		
		imageTabsDiv.style.position = 'absolute';
    imageTabsDiv.style.top = '10px'; 
    imageTabsDiv.style.left = '-25px'; 

	}   // end createTabImages method


	//
	// Replace the polaroid image with the images/navPhotos/theArt_polaroidSmall.png
	//
	imageReplacement(polaroid) {
		
		// Display the passed-in polaroid's tagname in an alert dialog window
		
		alert(polaroid.tagName);
		
		// Replace the current image with the 'theArt_polaroidSmall.png' image
		
		polaroid.src = 'images/navPhotos/theArt_polaroidSmall.png';

	}   // end imageReplacement method


	//
	// Change the styles applied to the <p> tags within section#motd as shown
	// in the final result screen shot.
	//
	styleTags(pList) {

		// step through the passed-in pList nodelist and change the 
		// aforementioned styles on each <p> element in section#motd
		
		pList.forEach(p => {
			p.style.fontFamily = '"Tahoma", "Trebuchet MS", sans-serif';
			p.style.fontSize = '13px';
			p.style.color = '#fff';
			p.style.backgroundImage = `url(images/pBackground.png)`;
			p.style.borderRadius = '10px';
			p.style.textShadow = '-1px -1px 1px #000';
			p.style.paddingTop = '2px';
			p.style.paddingBottom = '2px';
			p.style.paddingLeft = '1px';
	});

	}  // end styleTags method


	//
	// Change the copyright symbol "2023 Jon Cooley" text into copyright symbol 
	// "2023 yourNameHere" where "yourNameHere" should be an email link to 
	// your CVTC email address (replace "yourNameHere" with your name :-)
	//
	changeCopyright(copyRight, fullName, cvtcEmail, currentYear) {

		// Create a new email anchor element with appropriate href attribute placing
		// your name as its text content - store reference to new tag in variable 
		// named emailAddress
		
		let emailAddress = document.createElement('a');
		emailAddress.href = `mailto:${cvtcEmail}`;
		

		// Create Name text content inside link (text node) storing reference 
		// in emailText and place link text content in the <a> tag using the 
		// shortcut way with the innerText property.
		
		let emailText = document.createTextNode(fullName);
		emailAddress.innerText = fullName;

		// replace span tag's content with just the "'copyright symbol here' currentYearHere "
		
		copyRight.innerHTML = `&copy; ${currentYear} `;
		
		// append email address at end of <span>'s content
		
		copyRight.appendChild(emailAddress);

	}  // end changeCopyright method

}  // end class MyDOMAccess


//
// Function init will be "command-central" of this app as it will 
// create an instance of your MyDOMAccess class and then will use
// the created instance to call the methods of the class passing them
// any needed parameter values as specified below.
// 
function init() {

	// Create a new instance object of the MyDOMAccess class
	// and store it in a lexically scoped variable named myInstance
	
	let myInstance = new MyDOMAccess();

	// Get a reference to the aside#primaryPic tag and store it
	// into a lexically scoped variable named primaryPic
	
	let primaryPic = document.querySelector('aside#primaryPic');

	// Call myInstance's createTabImages method passing it primaryPic
	
	myInstance.createTabImages(primaryPic);

	// In a single statement, get a reference to the img tag 
	// inside div#defaultTab using the querySelectorAll() method.
	// Store it into a lexically scoped variable named polaroidImage.
	
	let polaroidImage = document.querySelectorAll('div#defaultTab img')[0];

	// Call myInstance's imageReplacement method passing it polaroidImage
	
	myInstance.imageReplacement(polaroidImage);

	// In a single statement, get a nodelist of references to the 
	// <p> tags within section#motd and pass the nodelist directly 
	// as a parameter to the styleTags() method of myInstance 
	// without storing the nodelist in a variable.
	
	myInstance.styleTags(document.querySelectorAll('section#motd p'));

	// In a single statement, call myInstance's changeCopyright method
	// passing it the following four parameters:
	//  1) a reference to the <span id="copyRight"> tag
	//	2) your full name
	//	3) your CVTC email address
	//	4) the current year (do NOT hardcode this) 
	//			look up how to do this using a method of JavaScript's Date class
	//
	
	myInstance.changeCopyright(
		document.querySelector('span#copyRight'),
		'Mady Pashibin',
		'mpashibin@cvtc.edu',
		new Date().getFullYear()
);
	

}  // end init function

window.onload = init;