$(document).foundation();

$( document ).ready(function() {

  // initial variables
  var validationPassed = true;
  const quizContainer = $('#quiz');
  const resultsContainer = $('#results');
  const buttonContainerHTML = $('#buttons')[0].outerHTML;

  // remove the button container from the DOM once HTML is stored
  $('#buttons').remove();

  const myQuestions = [
    {
      heading: "fracture",
      questionAlt: "Myron looking tough and showing off a dragon illustration on his cast - illustrated by Suwin Chan",
      answerAlt: "Myron lounging in a playground structure, arms behind his head",
      question: "This summer Myron fractured his arm. How did he break it?",
      answers:{
        a: "Climbing a tree",
        b: "Monkey bars",
        c: "Trampoline park",
        d: "Rock climbing"
      },
      correctAnswer: "b",
      correctness: false
    },
    {
      heading: "disneyland",
      questionAlt: "Myron with his hands in his pockets, walking in a raised planter with a tree. In the background is a fake mountain.",
      answerAlt: "Myron and Mike on a slow boat ride, with 'Storybook Land' spelled out in flowers behind them",
      question: "This winter we went to Disneyland with Grandma Sue. Myron’s favorite ride was:",
      answers:{
        a: "The Matterhorn",
        b: "Big Thunder Mountain",
        c: "Mr. Toad's Wild Ride",
        d: "The Haunted Mansion"
      },
      correctAnswer: "c",
      correctness: false
    },
    {
      heading: "blizzard",
      questionAlt: "A birdfeeder covered with large clumps of snow in the foreground. Background filled with snow and a mound over the play house. So much snow.",
      answerAlt: "Myron eating homemade ice cream out of a large mixing bowl",
      question: "What delicious treat did Mike and Myron make during the historic Blizzard of 2026?",
      answers:{
        a: "Snow cream, a.k.a. scream",
        b: "Hot chocolate",
        c: "Ice cream sundaes",
        d: "Pizza"
      },
      correctAnswer: "a",
      correctness: false,
      link: "",
      linkText: ""
    },
    {
      heading: "presentation",
      questionAlt: "Mike wearing a beanie and slippers in the kitchen",
      answerAlt: "Mike giving a thumbs up and standingn next to Myron, who is inside a sherrif cutout",
      question: "Mike gave a spoken word style presentation at a conference called Code for America Summit. What was the title of his presentation?",
      answers:{
        a: "What drum and bugle corps and codesign have in common",
        b: "What public transit can teach us about user research",
        c: "The science of user experience and the art of bicycle maintenance",
        d: "What if government contracting were a musical? Tips for teamwork."
      },
      correctAnswer: "d",
      correctness: false
    },
    {
      heading: "wedding",
      questionAlt: "Jeanne standing behind Em, who is seated. Both are laughing.",
      answerAlt: "Fiona wearing blue clown wig",
      question: "This summer Em’s best friend Jeanne celebrated her marriage to Fiona with a big party: What kids costume item did Emily wear while giving a toast to Jeanne?",
      answers:{
        a: "Glasses and fake nose",
        b: "Tiara",
        c: "Blue clown wig",
        d: "Top hat"
      },
      correctAnswer: "c",
      correctness: false
    },
    {
      heading: "monsoon",
      questionAlt: "Visitors looking at cliff dwellings in Mesa Verde",
      answerAlt: "Nancy with her arm around Em in Mesa Verde",
      question: "Which pair of people braved a monsoon downpour while touring Mesa Verde National Park?",
      answers:{
        a: "Mike & Myron",
        b: "Emily & Emily’s Mom, Nancy",
        c: "Myron & Emily’s Dad, Joe",
        d: "Mike & Emily"
      },
      correctAnswer: "b",
      correctness: false
    },
    {
      heading: "karate",
      questionAlt: "Myron holding a notepad with a picture of a hand",
      answerAlt: "Myron presenting his orange belt certificate",
      question: "Myron has been working hard at Kempo Karate, what color belt is Myron wearing in Karate?",
      answers:{
        a: "White",
        b: "Yellow",
        c: "Orange",
        d: "Green"
      },
      correctAnswer: "c",
      correctness: false
    },
    {
      heading: "theater",
      questionAlt: "Myron on stage with a few other kids. Myron looks straight at the camera, with his index and middle fingers pointed at his eyes.",
      answerAlt: "Myron as the mouse king, with crown, mask with ears and nose, and a large yellow lego block as cheese",
      question: "This year we have seen a bunch of theater performances, some of which Myron has participated in. Myron’s favorite character that he played was:",
      answers:{
        a: "Bee with a giant stinger",
        b: "Clock with a bone-shattering tick-tock",
        c: "Mouse King from The Nutcracker",
        d: "Escaping turkey on Thanksgiving"
      },
      correctAnswer: "d",
      correctness: false
    },
    {
      heading: "pets",
      questionAlt: "Dog sitting in Myron's car seat",
      answerAlt: "Tessa licking Myron's chin while Myron looks sideways",
      question: "This year our dear cat Molly passed away. After fostering a rescue dog that did not work out, we adopted a 6month old terrier mix named:",
      answers:{
        a: "ToeJam Earl Engstach",
        b: "Tessa Blizzard Engstach",
        c: "Suzy Jawn Engstach",
        d: "Toothless Daydream Engstach"
      },
      correctAnswer: "b",
      correctness: false
    },
    {
      heading: "renaissance faire",
      questionAlt: "Myron wearing dragon wings and seated holding a large lemonade",
      answerAlt: "Myron with his head in a cutout as a snail wearing a crown",
      question: "Mike and Myron went to the Ocean State Renaissance Faire. Which court did they get sorted into?",
      answers:{
        a: "Snail: Your love of knowledge and the pursuit of it makes you fine conversation at the King's banquet table. You hold yourself to a higher standard and take your responsibilities to those around you seriously.",
        b: "Duck: There’s never a dull moment at Lord Duck’s tables, every feast is filled with joy, laughter, and performances. You’re not afraid to let loose in the name of a good time, especially if it means you get to be goofy.",
        c: "Dog: You love sitting around the table and supporting others as they share tales of great courage in the face of unknown fears. You’re almost as well known for your accomplishments as you are for your undying loyalty to your friends and liege lord.",
        d: "Rabbit: You have to keep on your toes during dinner with the Duke lest you find yourself eating shaving cream instead of mashed potatoes. You have an aptitude for solving riddles and finding creative solutions to problems."
      },
      correctAnswer: "a",
      correctness: false,
      link:"https://www.osrenfaire.com/choose-your-court",
      linkText: "Thanks to the Ocean State Renaissance Faire."
    },
    {
      heading: "Work",
      questionAlt: "Em holding a home grown pumpkin",
      answerAlt: "Em wearing a floppy hat at the beach",
      question: "Em wrapped up three years working at which state agency?",
      answers:{
        a: "The RI Department of Education",
        b: "Serve Rhode Island",
        c: "RI State Council on the Arts",
        d: "RI Umbrella Company"
      },
      correctAnswer: "a",
      correctness: false,
      linkText: "Em is now working at the Rhode Island Afterschool Network."
    }
  ]

  // sets height of parent element to correct layout since there is absolute positioning involved
  function setQuizHeight(){
    divHeight = $('.active-slide').height();
    // set to 0 if undefined (happens if .active-slide is not present, like at end)
    if (typeof divHeight === 'undefined'){
      divHeight = 0;
    }
    $('#quiz').css({'height' : divHeight});
  }

  // avoiding some repetition when building html for respnsive images
  function responsiveImage(imgname, alt){
    return(`
      <img
         alt="${alt}"
         src="img/${imgname}_m.jpeg"
         srcset="
            img/${imgname}_s.jpeg 600w,
            img/${imgname}_m.jpeg 1096w,
            img/${imgname}_l.jpeg 1284w,
            img/${imgname}_xl.jpeg 1540w,
         "
         sizes="
         (min-width: 1136px) 1096px,
         (min-width: 2048px) 1284px,
         (min-width: 2430px) 1540px,
         100vw
         "
      >
    `);
  }


  // build quiz and show results functions
  function buildQuiz(){
    const output = [];

    const questionsLength = myQuestions.length;

    //for each question
    myQuestions.forEach((currentQuestion, questionNumber)=> {

        //human centered question number
        const thisQuestionNumber = questionNumber+1;

        //variable to store possible answers
        const answers =[];

        //for each available answers
        for(letter in currentQuestion.answers){

          //add html radio button
          answers.push(
            `<label>
              <input type="radio" name="question${questionNumber}" value="${letter}" disabled>
              ${currentQuestion.answers[letter]}
            </label>`
          );
        }

        // get the image tag using this function
        const imageTag = responsiveImage(currentQuestion.heading+"-question", currentQuestion.questionAlt);

        //add this question and its answers to the output
        output.push(
          `<div class="slide grid-x grid-padding-x">
            <div class="large-12 cell subheader" id="progress">
              #${thisQuestionNumber} out of ${questionsLength}
            </div>
            <h2 class="heading large-12 cell question-title">
              ${currentQuestion.heading}
            </h2>
            <div class="question-image large-8 medium-6 small-12 cell">
              ${imageTag}
            </div>
            <div class="question-business large-4 medium-6 small-12 cell">
              <div class="question">
                ${currentQuestion.question}
              </div>
              <div class="form-error">
                That's not a choice. Please make a choice before continuing. These are your options.
              </div>
              <div class="answers">
                ${answers.join('')}
              </div>
            </div>
          </div>`
        );
      }
    );

    // combine our output list into one string of HTML and put it on the page
    quizContainer.html(output.join(''));

    // set quiz height initially
    setQuizHeight();
  }

  function showResults(){
    //go no further if we haven't passed validation
    validation();
    if(validationPassed == false){
      return false;
    }

    //remove min height so we can make the quiz disappear
    $('.minheight').removeClass('minheight');

    //reset heading
    $('#title').html('Results');

    // gather answers from our quiz
    const answerContainers = $('.answers');

    //keep track of user's answers
    let numCorrect = 0;

    // build HTML of all questions and answers
    const output = [];

    // for each question
    myQuestions.forEach( (currentQuestion, questionNumber) => {
      // find selected answer
      const answerContainer = answerContainers[questionNumber];
      const selector = `input[name=question${questionNumber}]:checked`;
      const userAnswer = (answerContainer.querySelector(selector) || {}).value;

      // resetting correctness attribute
      currentQuestion['correctness'] = false;

      // get the image tag using this function
      const imageTag = responsiveImage(currentQuestion.heading+"-answer", currentQuestion.questionAlt);

      // if answer is correct
      if(userAnswer === currentQuestion.correctAnswer){
          // add to the number of correct answers
          numCorrect++;

          // set object as correct
          currentQuestion['correctness'] = true;

          // add question and answer to output
          output.push(
            `<div class="result-slide grid-x grid-padding-x correct" id="question-${questionNumber}">
              <h2 class="heading large-12 cell question-title">
                ${currentQuestion.heading}:
                <span class="indicator">
                  Correct
                </span>
              </h2>
              <div class="answer-image large-8 medium-6 small-12 cell">
                ${imageTag}
              </div>
              <div class="answer-business large-4 medium-6 small-12 cell">
                <div class="question">
                  ${currentQuestion.question}
                </div>
                <div class="user-answer">
                  <span class="answer-label">Your answer</span>, "${currentQuestion.answers[userAnswer]}": <span class="indicator">Correct</span>
                </div>
              </div>
            </div>`
          )
      }
      else{
          // if answer incorrect
          // set object as incorrect
          currentQuestion['correctness'] = false;

          // add question and answer to output
          output.push(
            `<div class="result-slide grid-x grid-padding-x incorrect" id="question-${questionNumber}">
              <h2 class="heading large-12 cell question-title">
                ${currentQuestion.heading}:
                <span class="indicator">
                  Incorrect
                </span>
              </h2>
              <div class="answer-image large-8 medium-6 small-12 cell">
                ${imageTag}
              </div>
              <div class="answer-business large-4 medium-6 small-12 cell">
                <div class="question">
                  ${currentQuestion.question}
                </div>
                <div class="user-answer">
                  <span class="answer-label">Your answer</span>, "${currentQuestion.answers[userAnswer]}": <span class="indicator">Incorrect</span>
                </div>
                <div class="correct-answer">
                  <span class="answer-label">Correct answer:</span> "${currentQuestion.answers[currentQuestion.correctAnswer]}"
                </div>
              </div>
            </div>`
          )
      }

    }); // end of foreach


    // remove active slide class to hide the last question
    $('.active-slide').removeClass('active-slide');
    setQuizHeight();

    // hide all the buttons
    $('#previous').addClass('hide');
    $('#submit').addClass('hide');

    // hide the quizParent
    $('#quizParent').addClass('hide');

    //calculate percentage correct
    var ratio = (numCorrect / myQuestions.length);
    const percentage = Math.round(((numCorrect / myQuestions.length)*100)) + '%';
    var resultsMessage = "Not bad.";

    if (ratio <= .5){
      resultsMessage = "No judgment!"
      // play audio
      $('#not-correct')[0].play();
    } else if (ratio >.5 && ratio <.8){
      resultsMessage = "All right."
      $('#number-one')[0].play();
    } else{
      resultsMessage = "Wow!"
      $('#number-one')[0].play();
    }

    //add message to top of results page
    output.unshift(
    `<div id="score">
      You got ${percentage} correct. ${resultsMessage} Let's review the answers.
    </div>`
    );

    //display output to html
    resultsContainer.html(output.join(''));
    $('#results-parent').removeClass('hide');

    //add links, if present
    // for each question
    myQuestions.forEach( (currentQuestion, questionNumber) => {
      if (typeof currentQuestion.link !== 'undefined'){
        // if there is a link
        $("#question-"+questionNumber+" .answer-business").append(
         `
         <div class="link">
          <a href="${currentQuestion.link}">
            ${currentQuestion.linkText}
          </a>
         </div>
         ` 
        );
      } else if (typeof currentQuestion.linkText !== 'undefined'){
        // if there is text but no link
        $("#question-"+questionNumber+" .answer-business").append(
         `
         <div class="link">
            ${currentQuestion.linkText}
         </div>
         ` 
        );
      }
    }); // end of for each


    //scroll to top
    window.scrollTo(0, 0);
  } // end of function

  // first run on page load
  buildQuiz();

  // pagination
  const slides = $('.slide');
  let currentSlide = 0;

  function showSlide(n) {
    //reset classes
    $(slides[currentSlide]).removeClass('active-slide');
    $(slides[n]).addClass('active-slide');

    //remove old buttons, add new buttons
    $('#buttons').remove();
    $('.active-slide .question-business').append(buttonContainerHTML);

    //reset button classes
    $('button').removeClass('hide');

    //show/hide buttons
    currentSlide = n;
    if(currentSlide === 0){
      $('#previous').addClass('hide');
    }
    if(currentSlide === slides.length-1) {
      $('#next').addClass('hide');
    } else {
      $('#submit').addClass('hide');
    }

    // for subsequent slides, run immediately
    setQuizHeight();

    // for first slide, wait until image loaded and run again
    $('.active-slide img').on('load', setQuizHeight);

    // enable fields on active slide
    $('.active-slide input').prop('disabled', false);

    //set focus
    $('.active-slide input').first().focus();

  }

  function validation(){
    if( $('.active-slide input:radio').is(':checked') == false ){
      $('.active-slide .form-error').addClass('is-visible');
      validationPassed = false;
    } else{
      $('.is-visible').removeClass('is-visible');
      validationPassed = true;
    }
    setQuizHeight();
  }

  function showNextSlide(){
    //go no further if we haven't passed validation
    validation();
    if(validationPassed == false){
      return false;
    }

    showSlide(currentSlide + 1);
    $('#intro').addClass('fadeout');
  }

  function showPreviousSlide(){
    showSlide(currentSlide - 1);
  }

  // show first slide
  showSlide(currentSlide);

  // event listeners
  $('.active-slide input:radio').change(validation);
  $('#quiz').on('click', '#previous', showPreviousSlide);
  $('#quiz').on('click', '#next', showNextSlide);
  $('#quiz').on('click', '#submit', showResults);
  $(window).resize(setQuizHeight);
});
