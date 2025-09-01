import { useState } from "react"; // ده library بتاعت use state لازم تستخدمها

// هنا انت اكيد هتسال نفسك انا لية مش عامل array ده جواه component علشان انا كل لما اشغل ال component ده array هيشتغل كل مرة فاحنا عايزين ال array يشتغل مرة واحده بس
const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
// console.log(messages);

// App يعتبر root component يعني اية يعني ده المكان اللي هحطي في باقي ال components علشان تعمل render لل user
export default function App() {
  // انت كان عندك data static يعني معرف step=1 فانت اللي هتغير ده كل شوية جواه الكود وانا مش عايز كده انا عايز اخلي component بتاعتي تشيل data يتعمل لية update 
  // فانت هتستخدم state لاني ده هي هتخلي data dynamic وبتعمل update data من نفس component مش من parent زي props ازاي استخدم ال state انت عندك function اسمها use state
  // ده react هي اللي موفرها بتخود initial value بتبدا منها وبترجع array بيكون شايل two values وهم :
  // 1) initial value = 1 ده اللي بكتبها جواه كود jsx
  // 2) function اللي هتخليني اعمل update لل initial value

  // let [test, setName] = useState({ name: 'kiro' });
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true); // انا عملت state بتخليني بدل ادوس علي button بتاع x بيقفل component فانت لازم اساسا يكون initial value ب true علشان 
  // انت اول لما بتفتح app بيكون component موجوده 


  // اني بدل مانا حاطط ال function اللي هتتنفذ جواه event في كود jsx لا انا افصل اني اعمل function برا وابعت call بتاعها value بس كده 
  function handlePrevious() {
    // اية الفكرة من ال condition ده اني اخري اعرض رقم 1 بس يعني ماينفعش ولا 0 ولا -1
    if (step > 1) {
      setStep((s) => s - 1);
    }
  }

  function handleNext() {
    // 🔴 const [step, setStep] = useState(1); // ده غلط لية لاني من rules of hooks انك تكتب hook في component نفسو مش جواه functions او اي حاجة تانية زي ال if 

    if (step < 3) {

      setStep((s) => s + 1); // انا لما دوست علي button عمل update لل state كل ده عن طريق state
      // setStep((s) => s + 1); // هنا انا عملت فكرة اني عملت function callback بتكون معتمدة current state variable 
    }
    // step = step + 1; // ده غلط لية علشان انت عندك react بيوفر ليك function بتكون مع use state لازم تستخدمها علشان تعمل update وتعمل rerender لل component

    // test.name = 'ashraf'; // bad practise لية علشان ممكن اساسا object او array بتاع ال usestate يكون كبيرة جدا فصعب انك تعمل update لل component
    // setName({ name: 'ashraf' }); 
  }

  return <>
    <button className="close" onClick={() => setIsOpen((isOpen) => !isOpen)}>&times;</button> {/*  فانت هنا لما user يدوس true هتكون false يعني مش هيعرض component والعكس*/}

    {
      isOpen &&
      <div className="steps">
        <div className="numbers">
          <div className={step >= 1 ? 'active' : ''}>1</div> {/*  انا عملت condition ده علشان لما ادوس علي button next يخلي number لونها بنفسجي  */}
          <div className={step >= 2 ? 'active' : ''}>2</div>
          <div className={step >= 3 ? 'active' : ''}>3</div>
        </div>

        <p className="message">Step {step}:{messages[step - 1]}</p> {/* انا عملت اني خليت message dynamic مش اكتر*/}

        <div className="buttons">

          <button style={{ backgroundColor: '#7950f2', color: '#ffff' }} onClick={handlePrevious}>Previous</button> {/* انا هنا كده عملت event علي button ده*/}
          <button style={{ backgroundColor: '#7950f2', color: '#ffff' }} onClick={handleNext}>Next</button>
        </div>

      </div >
    }

  </>
}



// 👀👀 Notes 👀👀
// 1) لما تيجي تسمي الملف بتاع component لازم يكون نفس اسم component ويكون captial
// 2) اني جواه element نفسو اقدر اعمل كذا event مش event واحد 
// 3) انك لما تيجي تعمل fucntion لازم تكون value مش call لية علشان حاجة واحده وهي هيتنفذ على طول أول ما يتعمل render للـ component 
// بتاعتك فانت عايز انت اللي دوس فلازم تكون value <p onClick={()=>alert('asdas)}></p>
// 4) useState,useEffect اي حاجة تبدا ب use اعرف اني ده hook فانت كده لازم تعرف ال hook ده في اول fucntion component بتاعتك يعني مش هينفع ولا جواه :
// 1) اي function تانية 
// 2) او جواه if,forloop
// 5) بلاش تستخدم state manualy يعني من غير set function اللي بتكون جايا مع use state لية لاني من غير ده انت كده مش هتعمل update لل state ولا حتي هتعمل rerender لل
// component اساسا يبقي لازم تستخدم set function علشان هي ده اللي بتعمل update لل state زي مثال button اللي فوق ده
// 6) وانت لما بيكون عندك component بيكون في data مثلا وعندك button بيعمل action اني يزود رقم او حاجة component بيتعمل لية render من الاول ب data جديدة فا data القديمة هتتمسح
// 7) وانت بتقفل component عن طريق button x state بتكون عاملها save لل data الحالية بمعني انت اتحركت step يعني بقيت step 2 فانت لوا قفلت component وفتحت component
// تاني هيعرض اخر حاجة وهي 2 
// 8) لوا انا عايز ارجع اكتر من element زي button + div استخدم react fragment احسن لية مش بيخلي عنصر اللي هيشيل الكلام يظهر في dom
// 9) وانت بتتعامل مع value بتعتمد علي value اللي قبله احسن حاجة تعمله تستخدم callback function جواه setter function اللي بتعمل update لل state غير كده بلاش تعمل ده
// 10) كل component بيكون لية state خاصة بي هو بمعني اني لوا زودت رقم state x مش هتعمل تاثير علي state y هتكون زي ماهي 