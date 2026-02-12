document.addEventListener("DOMContentLoaded", function(){
  const zenzyPage = document.getElementById("zenzyPage");
  const zenzyEggClick = document.getElementById("zenzyEggClick");
  const zenzyEggState = document.getElementById("zenzyEggState");
  const zenzySadState = document.getElementById("zenzySadState");
  const zenzyStatusText = document.getElementById("zenzyStatusText");
  const collectZenzyBtn = document.getElementById("collectZenzyBtn");
  const adoptMessage = document.getElementById("adoptMessage");
  const zenzyHelpModal = document.getElementById("zenzyHelpModal");
  const zenzyHelpYes = document.getElementById("zenzyHelpYes");
  const zenzyHelpNo = document.getElementById("zenzyHelpNo");
  const zenzyHelpInfo = document.getElementById("zenzyHelpInfo");
  const zenzyHelpInfoOk = document.getElementById("zenzyHelpInfoOk");
  const zenzyHatchingModal = document.getElementById("zenzyHatchingModal");
  const zenzyHomeModal = document.getElementById("zenzyHomeModal");
  const zenzyHomeModalOk = document.getElementById("zenzyHomeModalOk");
  const zenzyHomeConfirmModal = document.getElementById("zenzyHomeConfirmModal");
  const zenzyHomeConfirmYes = document.getElementById("zenzyHomeConfirmYes");
  const zenzyHomeConfirmNo = document.getElementById("zenzyHomeConfirmNo");
  const petAdoptionScreen = document.getElementById("petAdoptionScreen");
  const zenzyNameInput = document.getElementById("zenzyNameInput");
  const adoptZenzyBtn = document.getElementById("adoptZenzyBtn");
  const homeZenzyName = document.getElementById("homeZenzyName");
  const petZenzyName = document.getElementById("petZenzyName");
  const homeZenzyContainer = document.querySelector('.home-zenzy-container');
  const zenzyStageEl = document.getElementById("zenzyStage");
  const zenzyBackground = document.getElementById("zenzyBackground");
  const zenzyAvatar = document.getElementById("zenzyAvatar");
  const zenzyAvatarFriend = document.getElementById("zenzyAvatarFriend");
  const zenzySpeech = document.getElementById("zenzySpeech");
  const zenzyWallpaper = document.getElementById("zenzyWallpaper");
  const zenzyCarpet = document.getElementById("zenzyCarpet");
  const zenzyWallLeft = document.getElementById("zenzyWallLeft");
  const zenzyWallRight = document.getElementById("zenzyWallRight");
  const feedZenzyBtn = document.getElementById("feedZenzyBtn");
  const drinkZenzyBtn = document.getElementById("drinkZenzyBtn");
  const playZenzyBtn = document.getElementById("playZenzyBtn");
  const playPCBtn = document.getElementById("playPCBtn");
  const doArtBtn = document.getElementById("doArtBtn");
  const readZenzyBtn = document.getElementById("readZenzyBtn");
  const sleepZenzyBtn = document.getElementById("sleepZenzyBtn");
  const cheerZenzyBtn = document.getElementById("cheerZenzyBtn");
  const calmZenzyBtn = document.getElementById("calmZenzyBtn");
  const zenzySleepModal = document.getElementById("zenzySleepModal");
  const sleepMusicOption = document.getElementById("sleepMusicOption");
  const sleepMeditateOption = document.getElementById("sleepMeditateOption");
  const sleepStoryOption = document.getElementById("sleepStoryOption");
  const insufficientZpModal = document.getElementById("insufficientZpModal");
  const goToQuestsBtn = document.getElementById("goToQuestsBtn");
  const closeInsufficientZpBtn = document.getElementById("closeInsufficientZpBtn");
  const cheerUpModal = document.getElementById("cheerUpModal");
  const calmDownModal = document.getElementById("calmDownModal");
  const emotionalActivityResultModal = document.getElementById("emotionalActivityResultModal");
  const cheerUpActivities = document.getElementById("cheerUpActivities");
  const calmDownActivities = document.getElementById("calmDownActivities");
  const closeCheerUpModal = document.getElementById("closeCheerUpModal");
  const closeCalmDownModal = document.getElementById("closeCalmDownModal");
  const closeEmotionalActivityModal = document.getElementById("closeEmotionalActivityModal");
  const emotionalActivityTitle = document.getElementById("emotionalActivityTitle");
  const emotionalActivityMessage = document.getElementById("emotionalActivityMessage");
  const takeZenzyHomeBtn = document.getElementById("takeZenzyHomeBtn");
  const decorButtons = document.querySelectorAll('.decor-btn');
  const toyButtons = document.querySelectorAll('.toy-btn');
  const dayOutButtons = document.querySelectorAll('.day-out-btn');
  const searchEggBtn = document.getElementById("searchEggBtn");
  const evolveZenzyBtn = document.getElementById("evolveZenzyBtn");
  const eggHuntScreen = document.getElementById("eggHuntScreen");
  const eggHuntStage = document.getElementById("eggHuntStage");
  const zenzyCount = document.getElementById("zenzyCount");
  const eggCount = document.getElementById("eggCount");
  const eggsSection = document.getElementById("eggsSection");
  const eggInventoryCount = document.getElementById("eggInventoryCount");
  const combineEggBtn = document.getElementById("combineEggBtn");
  const hatchEggBtn = document.getElementById("hatchEggBtn");
  
  // Health bar elements
  const overallHealthBar = document.getElementById("overallHealthBar");
  const overallHealthPercent = document.getElementById("overallHealthPercent");
  const emotionalBar = document.getElementById("emotionalBar");
  const emotionalPercent = document.getElementById("emotionalPercent");
  const hungerBar = document.getElementById("hungerBar");
  const hungerPercent = document.getElementById("hungerPercent");
  const thirstBar = document.getElementById("thirstBar");
  const thirstPercent = document.getElementById("thirstPercent");
  const tiredBar = document.getElementById("tiredBar");
  const tiredPercent = document.getElementById("tiredPercent");
  const socialBar = document.getElementById("socialBar");
  const socialPercent = document.getElementById("socialPercent");
  const activityBar = document.getElementById("activityBar");
  const activityPercent = document.getElementById("activityPercent");
  const stimulationBar = document.getElementById("stimulationBar");
  const stimulationPercent = document.getElementById("stimulationPercent");
  const eggHuntBackground = document.getElementById("eggHuntBackground");
  const eggHuntEgg = document.getElementById("eggHuntEgg");
  const eggHuntNext = document.getElementById("eggHuntNext");
  const eggHuntCollect = document.getElementById("eggHuntCollect");
  const eggHuntBack = document.getElementById("eggHuntBack");
  const homeScreen = document.getElementById("home");
      const checkinScreen = document.getElementById("checkin");
      const reasonScreen = document.getElementById("reason");
      const celebrationOverlay = document.getElementById("celebrationOverlay");
      const celebrationMessage = document.getElementById("celebrationMessage");
      const celebrationCoins = document.getElementById("celebrationCoins");
      const mindfulnessScreen = document.getElementById("mindfulness");
      const gratitudeScreen = document.getElementById("gratitude");
      const amazingMeScreen = document.getElementById("amazingMe");
      const getMovingScreen = document.getElementById("getMoving");
      let starElements = [];
      const checkinFeelings = document.querySelectorAll("#checkin .feeling");
      const submitReason = document.getElementById("submitReason");
      const completeMindfulness = document.getElementById("completeMindfulness");
      const breathingText = document.getElementById("breathingText");
      const mindfulnessIntro = document.getElementById("mindfulnessIntro");
      const breathingCircle = document.querySelector(".breathing-circle");
      const mindfulnessInput = document.getElementById("mindfulnessInput");
      const mindfulnessInputField = document.getElementById("mindfulnessInputField");
      const breathingSquare = document.getElementById("breathingSquare");
      const squareSides = breathingSquare ? breathingSquare.querySelectorAll('.side') : [];
      const submitGratitude = document.getElementById("submitGratitude");
      const submitAmazing = document.getElementById("submitAmazing");
      const startTimer = document.getElementById("startTimer");
      const completeMoving = document.getElementById("completeMoving");
      const movingPrompt = document.getElementById("movingPrompt");
      const petShop = document.getElementById('petShop');
      const sleepScreen = document.getElementById('sleep');
      const sleepMusicScreen = document.getElementById('sleepMusic');
      const sleepMeditationScreen = document.getElementById('sleepMeditation');
      const sleepStoryScreen = document.getElementById('sleepStory');
      const toolboxScreen = document.getElementById('toolbox');
      const redActivitiesScreen = document.getElementById('redActivities');
      const greenActivitiesScreen = document.getElementById('greenActivities');
      const blueActivitiesScreen = document.getElementById('blueActivities');
      const helpScreen = document.getElementById('help');
      const problemText = document.getElementById('problemText');
      const problemDecisionScreen = document.getElementById('problemDecision');
      const problemNoScreen = document.getElementById('problemNoScreen');
      const problemActionsScreen = document.getElementById('problemActions');
      const problemYes = document.getElementById('problemYes');
      const problemNo = document.getElementById('problemNo');
      const problemChoiceModal = document.getElementById('problemChoiceModal');
      const problemChoiceOk = document.getElementById('problemChoiceOk');
      const problemRewardModal = document.getElementById('problemRewardModal');
      const problemChoiceButtons = document.querySelectorAll('.problem-choice');
      const questsScreen = document.getElementById('quests');
      const questDetailScreen = document.getElementById('questDetail');
      const questDetailTitle = document.getElementById('questDetailTitle');
      const questDetailText = document.getElementById('questDetailText');
      const questDetailBack = document.getElementById('questDetailBack');
      const emotionsMatchingScreen = document.getElementById('emotionsMatchingScreen');
      const emotionsMatchingContainer = document.getElementById('emotionsMatchingContainer');
      const completeEmotionsMatching = document.getElementById('completeEmotionsMatching');
      const happinessScreen = document.getElementById('happinessScreen');
      const happinessOptions = document.getElementById('happinessOptions');
      const additionalHappiness = document.getElementById('additionalHappiness');
      const completeHappiness = document.getElementById('completeHappiness');
      const emotionActivityScreen = document.getElementById('emotionActivityScreen');
      const emotionActivityTitle = document.getElementById('emotionActivityTitle');
      const emotionActivityPrompt = document.getElementById('emotionActivityPrompt');
      const emotionActivityOptions = document.getElementById('emotionActivityOptions');
      const additionalEmotion = document.getElementById('additionalEmotion');
      const completeEmotionActivity = document.getElementById('completeEmotionActivity');
      const socialDetectiveIntro = document.getElementById('socialDetectiveIntro');
      const startSocialDetective = document.getElementById('startSocialDetective');
      const socialActivityScreen = document.getElementById('socialActivityScreen');
      const socialActivityTitle = document.getElementById('socialActivityTitle');
      const socialActivityPrompt = document.getElementById('socialActivityPrompt');
      const completeSocialActivity = document.getElementById('completeSocialActivity');
      const friendshipDetectiveIntro = document.getElementById('friendshipDetectiveIntro');
      const startFriendshipDetective = document.getElementById('startFriendshipDetective');
      const friendshipActivityScreen = document.getElementById('friendshipActivityScreen');
      const friendshipScenarios = document.getElementById('friendshipScenarios');
      const completeFriendshipActivity = document.getElementById('completeFriendshipActivity');
      const feelingDetectiveIntro = document.getElementById('feelingDetectiveIntro');
      const startFeelingDetective = document.getElementById('startFeelingDetective');
      const feelingActivityScreen = document.getElementById('feelingActivityScreen');
      const feelingScenario = document.getElementById('feelingScenario');
      const communicationDetectiveIntro = document.getElementById('communicationDetectiveIntro');
      const startCommunicationDetective = document.getElementById('startCommunicationDetective');
      const communicationActivityScreen = document.getElementById('communicationActivityScreen');
      const communicationScenario = document.getElementById('communicationScenario');
      const communicationOptions = document.getElementById('communicationOptions');
      const completeCommunicationActivity = document.getElementById('completeCommunicationActivity');
      const identityDetectiveIntro = document.getElementById('identityDetectiveIntro');
      const startIdentityDetective = document.getElementById('startIdentityDetective');
      const identityActivityScreen = document.getElementById('identityActivityScreen');
      const identityActivityTitle = document.getElementById('identityActivityTitle');
      const identityActivityPrompt = document.getElementById('identityActivityPrompt');
      const identityActivityContent = document.getElementById('identityActivityContent');
      const completeIdentityActivity = document.getElementById('completeIdentityActivity');
      const feelingOptions = document.getElementById('feelingOptions');
      const completeFeelingActivity = document.getElementById('completeFeelingActivity');
      const worryManager = document.getElementById('worryManager');
      const worryText = document.getElementById('worryText');
      const worrySubmit = document.getElementById('worrySubmit');
      const distortionModal = document.getElementById('distortionModal');
      const distortionsScreen = document.getElementById('distortionsScreen');
      const distortionButtons = document.querySelectorAll('.distortion-item');
      const balancedThoughtScreen = document.getElementById('balancedThought');
      const balancedThoughtText = document.getElementById('balancedThoughtText');
      const balancedThoughtSubmit = document.getElementById('balancedThoughtSubmit');
      const yellowThingsScreen = document.getElementById('yellowThings');
      const completeYellow = document.getElementById('completeYellow');
      const rainbowActivityScreen = document.getElementById('rainbowActivity');
      const completeRainbow = document.getElementById('completeRainbow');
      const hotChocolateScreen = document.getElementById('hotChocolate');
      const hotChocolateText = document.getElementById('hotChocolateText');
      const balancedRewardModal = document.getElementById('balancedRewardModal');
      const balancedRewardOk = document.getElementById('balancedRewardOk');
      const shopBtns = document.querySelectorAll('.shop-btn');
      const pandaHabitat = document.getElementById('pandaHabitat');
      const closeShop = document.getElementById('closeShop');
      const shopMsg = document.getElementById('shopMsg');
      const coinsRows = document.querySelectorAll('.coins-row');
      const dailyComplete = document.getElementById('dailyComplete');
      const navSleep = document.getElementById('navSleep');
      const navToolbox = document.getElementById('navToolbox');
      const navHelp = document.getElementById('navHelp');
      const navPet = document.getElementById('navPet');
      const navQuests = document.getElementById('navQuests');
      const navWorry = document.getElementById('navWorry');
      const navHome = document.getElementById('navHome');
      const allScreens = document.querySelectorAll('.screen');
      const thermoSegments = document.querySelectorAll('.thermo-segment');
      const toolboxMsg = document.getElementById('toolboxMsg');
      const questWheels = document.querySelectorAll('.quest-wheel');
      const sleepMusicBtn = document.getElementById('sleepMusicBtn');
      const sleepMeditationBtn = document.getElementById('sleepMeditationBtn');
      const sleepStoryBtn = document.getElementById('sleepStoryBtn');
      const redPromptModal = document.getElementById('redPromptModal');
      const redResultModal = document.getElementById('redResultModal');
      const redResultText = document.getElementById('redResultText');
      const redResultPoints = document.getElementById('redResultPoints');
      const redYes = document.getElementById('redYes');
      const redNo = document.getElementById('redNo');
      const redABit = document.getElementById('redABit');
      const redResultOk = document.getElementById('redResultOk');
      const redActivityButtons = document.querySelectorAll('#redActivities .feeling');
      const bluePromptModal = document.getElementById('bluePromptModal');
      const blueResultModal = document.getElementById('blueResultModal');
      const blueResultText = document.getElementById('blueResultText');
      const blueResultPoints = document.getElementById('blueResultPoints');
      const blueYes = document.getElementById('blueYes');
      const blueNo = document.getElementById('blueNo');
      const blueABit = document.getElementById('blueABit');
      const blueResultOk = document.getElementById('blueResultOk');
      const blueActivityButtons = document.querySelectorAll('#blueActivities .feeling');
      const greenActivityButtons = document.querySelectorAll('#greenActivities .feeling');
      const grounding54321Screen = document.getElementById('grounding54321');
      const completeGrounding = document.getElementById('completeGrounding');
      const red54321Btn = document.getElementById('red54321Btn');
      const deepBreathsBtn = document.getElementById('deepBreathsBtn');
      const puzzleBtn = document.getElementById('puzzleBtn');
      const exerciseBtn = document.getElementById('exerciseBtn');
      const drawBtn = document.getElementById('drawBtn');
      const puzzleScreen = document.getElementById('puzzleScreen');
      const puzzleContainer = document.getElementById('puzzleContainer');
      const completePuzzle = document.getElementById('completePuzzle');
      const exerciseOptionScreen = document.getElementById('exerciseOptionScreen');
      const jumpingJacksBtn = document.getElementById('jumpingJacksBtn');
      const danceBtn = document.getElementById('danceBtn');
      const joggingBtn = document.getElementById('joggingBtn');
      const stretchBtn = document.getElementById('stretchBtn');
      const drawingScreen = document.getElementById('drawingScreen');
      const completeDrawing = document.getElementById('completeDrawing');
      let fromRedActivities = false;
      const foodFeedingModal = document.getElementById('foodFeedingModal');
      const feedingMsg = document.getElementById('feedingMsg');
      const drinkingModal = document.getElementById('drinkingModal');
      const drinkingMsg = document.getElementById('drinkingMsg');
      const playingModal = document.getElementById('playingModal');
      const playingMsg = document.getElementById('playingMsg');
      const artModal = document.getElementById('artModal');
      const readingModal = document.getElementById('readingModal');
      const pcModal = document.getElementById('pcModal');
      const artMsg = document.getElementById('artMsg');
      const readingMsg = document.getElementById('readingMsg');
      const pcMsg = document.getElementById('pcMsg');
      const greenResultModal = document.getElementById('greenResultModal');
      const greenResultOk = document.getElementById('greenResultOk');
      const settingsBtn = document.getElementById('settingsBtn');
      const settingsModal = document.getElementById('settingsModal');
      const closeSettingsBtn = document.getElementById('closeSettingsBtn');
      const soundToggle = document.getElementById('soundToggle');
      const resetAppBtn = document.getElementById('resetAppBtn');
      const privacyPolicyBtn = document.getElementById('privacyPolicyBtn');
      const privacyPolicyScreen = document.getElementById('privacyPolicy');
      const backFromPrivacy = document.getElementById('backFromPrivacy');
      let soundEnabled = true;

      const mindfulnessActivities = [
        { type: 'breathing', text: 'Take a deep breath' },
        { type: 'hotChocolate', text: 'Hot chocolate breathing' },
        { type: 'yellow', text: 'How many yellow things can you see?' },
        { type: 'rainbow', text: 'Can you spot an item of every colour of the rainbow?' },
        { type: 'square', text: 'Square breathing: in 4, hold 4, out 4, hold 4.' },
        { type: '5-4-3-2-1', text: '5-4-3-2-1 Grounding Activity' }
      ];
      let mindfulnessIndex = parseInt(localStorage.getItem('mindfulnessIndex') || '0', 10) || 0;

      const movingActivities = [
        'Jog on the spot for 60 seconds!',
        'How many star jumps can you do in 1 minute?',
        'How many press ups can you do in 1 minute?'
      ];
      let movingIndex = parseInt(localStorage.getItem('movingIndex') || '0', 10) || 0;
      let activeStarIndex = 0;
      let completedCount = parseInt(localStorage.getItem('completedStars') || '0', 10) || 0;

      // Celebration messages
      const celebrationMessages = [
        'Amazing work! 🌟',
        'You did it! 🎉',
        'Well done! 💪',
        'Fantastic job! ✨',
        'Superstar! ⭐',
        'Incredible! 🎊',
        'You\'re awesome! 💛',
        'Great effort! 🏆',
        'Keep it up! 🌈',
        'You rock! 🎸',
        'Brilliant! 💎',
        'Outstanding! 🌟',
        'Way to go! 🚀',
        'Excellent! 🎯',
        'You\'re a star! ⭐'
      ];
      
      // Home greeting messages
      const homeGreetings = [
        'Welcome back! 👋',
        'Great to see you! 😊',
        'Hello there! 🌟',
        'Ready for today? 💪',
        'Let\'s do this! 🎉',
        'You\'ve got this! ✨',
        'Happy to see you! 💛',
        'Let\'s get started! 🚀',
        'Time to shine! ⭐',
        'Another great day! 🌈',
        'Hey friend! 👋',
        'I\'m so glad to see you!',
        'I\'m so glad you\'re here!',
        'Ready to be awesome? 🌟',
        'Nice to see you! 💙',
        'Let\'s make today great! 🎯'
      ];
      
      // Set random greeting on load
      const homeGreetingEl = document.getElementById('homeGreeting');
      if(homeGreetingEl){
        const randomGreeting = homeGreetings[Math.floor(Math.random() * homeGreetings.length)];
        homeGreetingEl.textContent = randomGreeting;
        homeGreetingEl.classList.remove('lowered');
      }

      // Coins state
      const coinCountEl = document.getElementById('coinCount');
      let coins = parseInt(localStorage.getItem('coins') || '0', 10) || 0;
      coinCountEl.textContent = coins;
      const coinsCounterEl = document.querySelector('.coins-counter');
      // clicking the coins counter opens the panda/shop
      if(coinsCounterEl){
        coinsCounterEl.onclick = function(){
          const stage = localStorage.getItem('zenzyStage') || 'egg';
          homeScreen.style.display='none';
          if(stage === 'adopted'){
            updateShopSectionsVisibility();
            updateCounts();
            if(petShop) petShop.style.display='block';
          } else {
            if(zenzyPage) zenzyPage.style.display='block';
          }
        };
      }

      // Shop interactions use coins now
      if(closeShop){
        closeShop.onclick = function(){
          if(petShop) petShop.style.display='none';
          homeScreen.style.display='block';
          if(shopMsg) shopMsg.textContent='';
        };
      }

      if(shopBtns && shopBtns.length && shopMsg){
        shopBtns.forEach(function(b){
          b.onclick = function(){
            const cost = parseInt(b.dataset.cost||'0',10);
            const btnText = b.textContent;
            const habitat = b.dataset.habitat;
            if(coins>=cost){
              coins -= cost;
              localStorage.setItem('coins', coins);
              if(coinCountEl) coinCountEl.textContent = coins;
              if(habitat){
                if(pandaHabitat){
                  pandaHabitat.classList.remove('habitat-forest','habitat-bedroom','habitat-river');
                  pandaHabitat.classList.add(`habitat-${habitat}`);
                }
                shopMsg.textContent = 'Habitat updated!';
                setTimeout(()=>shopMsg.textContent='',1800);
              } else if(btnText.indexOf('Buy food') === 0){
                triggerFoodFeeding();
              } else if(btnText.indexOf('Give drink') === 0){
                triggerDrinking();
              } else if(btnText.indexOf('Play') === 0){
                triggerPlaying();
              } else {
                shopMsg.textContent = `You used ${cost} ZP!`;
                setTimeout(()=>shopMsg.textContent='',1800);
              }
            } else {
              showInsufficientZpModal();
            }
          };
        });
      }

      function showEarned(successEl, amount){
        const el = successEl.querySelector('.coins-earned');
        if(el){ el.textContent = `+${amount} ZP`; el.style.display = 'block'; }
      }

      // play a short reward sound (WebAudio) when coins are awarded
      function playRewardSound(){
        try{
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if(!AudioCtx) return;
          const ctx = new AudioCtx();
          const now = ctx.currentTime;
          const g = ctx.createGain();
          g.connect(ctx.destination);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.16, now + 0.01);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

          // Drum hit
          const drum = ctx.createOscillator();
          const drumGain = ctx.createGain();
          drum.type = 'sine';
          drum.frequency.setValueAtTime(130, now);
          drum.frequency.exponentialRampToValueAtTime(70, now + 0.14);
          drumGain.gain.setValueAtTime(0.9, now);
          drumGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
          drum.connect(drumGain);
          drumGain.connect(g);
          drum.start(now);
          drum.stop(now + 0.2);

          // Cheer (short filtered noise burst)
          const bufferSize = ctx.sampleRate * 0.3;
          const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for(let i = 0; i < bufferSize; i++){ data[i] = (Math.random() * 2 - 1) * 0.6; }
          const noise = ctx.createBufferSource();
          noise.buffer = buffer;
          const filter = ctx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(1200, now + 0.02);
          filter.Q.setValueAtTime(0.7, now + 0.02);
          const noiseGain = ctx.createGain();
          noiseGain.gain.setValueAtTime(0.0, now);
          noiseGain.gain.linearRampToValueAtTime(0.18, now + 0.03);
          noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
          noise.connect(filter);
          filter.connect(noiseGain);
          noiseGain.connect(g);
          noise.start(now + 0.02);
          noise.stop(now + 0.34);

          // Bright sparkle tones
          const notes = [659.25, 783.99, 987.77, 1318.5];
          let t = now + 0.06;
          for(let i = 0; i < notes.length; i++){
            const o = ctx.createOscillator();
            const og = ctx.createGain();
            o.type = 'triangle';
            o.frequency.setValueAtTime(notes[i], t);
            og.gain.setValueAtTime(0.0001, t);
            og.gain.linearRampToValueAtTime(0.18, t + 0.02);
            og.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
            o.connect(og);
            og.connect(g);
            o.start(t);
            o.stop(t + 0.18);
            t += 0.1;
          }

          setTimeout(()=>{ try{ if(ctx && ctx.close) ctx.close(); }catch(e){} }, 1200);
        }catch(e){}
      }

      function playCheeringSound(){
        try{
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if(!AudioCtx) return;
          const ctx = new AudioCtx();
          const now = ctx.currentTime;
          const duration = 2.5;
          
          // Create multiple voices cheering at different pitches
          const voices = 8;
          for(let v = 0; v < voices; v++){
            const startTime = now + (v * 0.08);
            const baseFreq = 400 + (v * 50) + Math.random() * 80;
            
            // Each voice does multiple cheers
            const cheers = 4;
            for(let c = 0; c < cheers; c++){
              const t = startTime + (c * 0.6);
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              
              osc.type = c % 2 === 0 ? 'sine' : 'triangle';
              osc.frequency.setValueAtTime(baseFreq, t);
              osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, t + 0.08);
              osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.8, t + 0.18);
              
              gain.gain.setValueAtTime(0.0, t);
              gain.gain.linearRampToValueAtTime(0.08, t + 0.02);
              gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
              
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start(t);
              osc.stop(t + 0.25);
            }
          }
          
          setTimeout(()=>{ try{ if(ctx && ctx.close) ctx.close(); }catch(e){} }, (duration * 1000) + 500);
        }catch(e){}
      }

      function showCelebration(onComplete, zpAmount, customMessage){
        if(!celebrationOverlay || !celebrationMessage) return;
        
        const amount = zpAmount || 10;
        
        // Random message
        const randomMessage = celebrationMessages[Math.floor(Math.random() * celebrationMessages.length)];
        celebrationMessage.textContent = customMessage || randomMessage;
        celebrationCoins.textContent = `+${amount} ZP`;
        
        // Show overlay
        celebrationOverlay.style.display = 'flex';
        
        // Award coins
        awardCoins(amount);
        
        // Trigger all celebration effects
        createConfetti(2);
        createBackgroundBurst();
        createCoinShower();
        createEmojiBurst();
        
        // Play cheering sound
        playCheeringSound();
        
        // Vibrate
        try{ if(navigator && navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 200]); }catch(e){}
        
        // Auto-dismiss after 5 seconds
        setTimeout(function(){
          celebrationOverlay.style.display = 'none';
          if(onComplete) onComplete();
        }, 5000);
      }

      function awardCoins(amount, successEl){
        coins += amount;
        localStorage.setItem('coins', coins);
        if(coinCountEl) coinCountEl.textContent = coins;
        if(successEl) showEarned(successEl, amount);
        updateCoinGlow();
        // short vibration to acknowledge coin reward on supported devices
        try{ if(navigator && navigator.vibrate) navigator.vibrate(180); }catch(e){}
        // play reward sound
        playRewardSound();
      }
      function updateCoinGlow(){
        const currentCompleted = document.querySelectorAll('.star-segment.completed').length;
        const starsDone = currentCompleted > 0 && currentCompleted % 5 === 0;
        if(coinsRows && coinsRows.length){
          coinsRows.forEach(function(row){ row.classList.toggle('glow', starsDone); });
        }
      }

      function playChompingSound(){
        try{
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if(!AudioCtx) return;
          const ctx = new AudioCtx();
          const now = ctx.currentTime;
          const duration = 10;
          const chomps = 8;
          const chompInterval = duration / chomps;
          for(let c = 0; c < chomps; c++){
            const t = now + (c * chompInterval);
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(220 + Math.random() * 80, t);
            osc.frequency.exponentialRampToValueAtTime(100, t + 0.1);
            gain.gain.setValueAtTime(0.15, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.2);
          }
          setTimeout(()=>{ try{ if(ctx && ctx.close) ctx.close(); }catch(e){} }, (duration * 1000) + 500);
        }catch(e){}
      }

      function playSlurpingSound(){
        try{
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if(!AudioCtx) return;
          const ctx = new AudioCtx();
          const now = ctx.currentTime;
          const duration = 10;
          const slurps = 6;
          const slurpInterval = duration / slurps;
          for(let s = 0; s < slurps; s++){
            const t = now + (s * slurpInterval);
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(450 + Math.random() * 120, t);
            osc.frequency.exponentialRampToValueAtTime(200, t + 0.25);
            gain.gain.setValueAtTime(0.12, t);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.35);
          }
          setTimeout(()=>{ try{ if(ctx && ctx.close) ctx.close(); }catch(e){} }, (duration * 1000) + 500);
        }catch(e){}
      }

      function playLaughingSound(){
        try{
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if(!AudioCtx) return;
          const ctx = new AudioCtx();
          const now = ctx.currentTime;
          const duration = 10;
          const laughs = 12;
          const laughInterval = duration / laughs;
          for(let l = 0; l < laughs; l++){
            const t = now + (l * laughInterval);
            const freq = 600 + (l % 3) * 250 + Math.random() * 100;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = l % 2 === 0 ? 'sine' : 'square';
            osc.frequency.setValueAtTime(freq, t);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.6, t + 0.12);
            gain.gain.setValueAtTime(0.0, t);
            gain.gain.linearRampToValueAtTime(0.14, t + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t);
            osc.stop(t + 0.16);
          }
          setTimeout(()=>{ try{ if(ctx && ctx.close) ctx.close(); }catch(e){} }, (duration * 1000) + 500);
        }catch(e){}
      }

      function triggerFoodFeeding(){
        if(!foodFeedingModal) return;
        feedingMsg.textContent = '';
        showModal(foodFeedingModal);
        playChompingSound();
        
        // Update health stats
        updateHealthStat('hunger', 30);
        updateHealthStat('emotional', 10);
        
        // Show eating Zenzy image
        const evolvedSet = getEvolvedSet();
        const originalSrc = zenzyAvatar ? zenzyAvatar.src : '';
        if(evolvedSet && evolvedSet['eating']){
          if(zenzyAvatar) zenzyAvatar.src = evolvedSet['eating'];
        } else if(zenzyAvatar){
          zenzyAvatar.src = 'Images/Red evolve eat.png';
        }
        
        setTimeout(()=>{
          feedingMsg.textContent = 'Thanks, I needed that!';
        }, 2500);
        setTimeout(()=>{
          hideModal(foodFeedingModal);
          // Restore emotion
          setRandomZenzyEmotion();
        }, 4500);
      }

      function triggerDrinking(){
        if(!drinkingModal) return;
        drinkingMsg.textContent = '';
        showModal(drinkingModal);
        playSlurpingSound();
        
        // Update health stats
        updateHealthStat('thirst', 30);
        updateHealthStat('emotional', 5);
        
        // Show drinking Zenzy image
        const evolvedSet = getEvolvedSet();
        const originalSrc = zenzyAvatar ? zenzyAvatar.src : '';
        if(evolvedSet && evolvedSet['drinking']){
          if(zenzyAvatar) zenzyAvatar.src = evolvedSet['drinking'];
        } else if(zenzyAvatar){
          zenzyAvatar.src = 'Images/red evolve drink.png';
        }
        
        setTimeout(()=>{
          drinkingMsg.textContent = 'Ahh, so refreshing!';
        }, 2500);
        setTimeout(()=>{
          hideModal(drinkingModal);
          // Restore emotion
          setRandomZenzyEmotion();
        }, 4500);
      }

      function triggerPlaying(){
        if(!playingModal) return;
        playingMsg.textContent = '';
        showModal(playingModal);
        playLaughingSound();
        
        // Update health stats
        updateHealthStat('activity', 30);
        updateHealthStat('stimulation', 25);
        updateHealthStat('emotional', 15);
        updateHealthStat('social', 10);
        
        // Show playing Zenzy image
        const evolvedSet = getEvolvedSet();
        const originalSrc = zenzyAvatar ? zenzyAvatar.src : '';
        if(evolvedSet && evolvedSet['playing']){
          if(zenzyAvatar) zenzyAvatar.src = evolvedSet['playing'];
        } else if(zenzyAvatar){
          zenzyAvatar.src = 'Images/Zenzy baby/zenzy playing.png';
        }
        
        setTimeout(()=>{
          playingMsg.textContent = 'That was so much fun!';
        }, 2500);
        setTimeout(()=>{
          hideModal(playingModal);
          // Restore emotion
          setRandomZenzyEmotion();
        }, 4500);
      }

      function triggerArt(){
        if(!artModal) return;
        artMsg.textContent = '';
        showModal(artModal);
        
        // Update health stats
        updateHealthStat('stimulation', 20);
        updateHealthStat('emotional', 15);
        updateHealthStat('activity', 10);
        
        // Show art Zenzy image
        if(zenzyAvatar){
          zenzyAvatar.src = 'Images/Zenzy baby/Zenzy art.png';
        }
        
        setTimeout(()=>{
          artMsg.textContent = 'Look what we made!';
        }, 2500);
        setTimeout(()=>{
          hideModal(artModal);
          // Restore emotion
          setRandomZenzyEmotion();
        }, 4500);
      }

      function triggerReading(){
        if(!readingModal) return;
        readingMsg.textContent = '';
        showModal(readingModal);
        
        // Update health stats
        updateHealthStat('emotional', 20);
        updateHealthStat('tired', 5);
        updateHealthStat('stimulation', 10);
        
        // Show reading Zenzy image
        if(zenzyAvatar){
          zenzyAvatar.src = 'Images/Zenzy baby/Reading Zenzi.png';
        }
        
        setTimeout(()=>{
          readingMsg.textContent = 'Great story time!';
        }, 2500);
        setTimeout(()=>{
          hideModal(readingModal);
          // Restore emotion
          setRandomZenzyEmotion();
        }, 4500);
      }

      function triggerPC(){
        if(!pcModal) return;
        pcMsg.textContent = '';
        showModal(pcModal);
        
        // Update health stats
        updateHealthStat('stimulation', 25);
        updateHealthStat('emotional', 15);
        updateHealthStat('activity', 10);
        updateHealthStat('social', 5);
        
        // Show PC Zenzy image
        if(zenzyAvatar){
          zenzyAvatar.src = 'Images/Zenzy baby/Zenzy PC.png';
        }
        
        setTimeout(()=>{
          pcMsg.textContent = 'Level up!';
        }, 2500);
        setTimeout(()=>{
          hideModal(pcModal);
          // Restore emotion
          setRandomZenzyEmotion();
        }, 4500);
      }

      function showDailyComplete(){
        showCelebration(function(){
          if(zenzyStage === 'helping' && completedCount >= 5){
            setZenzyStage('adopt_ready');
            updateZenzyPageForStage();
            showScreen(zenzyPage);
          } else {
            homeScreen.style.display = 'block';
          }
        }, 100, "Well done! You've completed your daily check in! I hope you come back tomorrow!");
      }

      // confetti
      function createConfetti(layers) {
        const layerCount = layers || 1;
        // vibrate on supported devices when confetti is created
        try{ if(navigator && navigator.vibrate) navigator.vibrate([120,40,120]); }catch(e){}
        for (let layer = 0; layer < layerCount; layer++) {
          for (let i = 0; i < 120; i++) {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.style.left = Math.random() * window.innerWidth + 'px';
            c.style.top = '0px';
            // vary size and color for a richer effect
            c.style.width = (6 + Math.random()*12) + 'px';
            c.style.height = c.style.width;
            c.style.backgroundColor = ['#1fa7a7','#FFD700','#FF69B4','#87CEEB','#FFA500','#ADFF2F'][Math.floor(Math.random()*6)];
            c.style.opacity = (0.75 + Math.random()*0.25).toString();
            c.style.animationDuration = (2.4 + Math.random()*1.6) + 's';
            c.style.animationDelay = (layer * 0.25) + 's';
            document.body.appendChild(c);
            setTimeout(()=>c.remove(), 3800);
          }
        }
      }

      function createEmojiBurst(){
        const emojis = ['🎉','✨','⭐','💛','🪙'];
        for(let i = 0; i < 18; i++){
          const e = document.createElement('div');
          e.className = 'celebration-emoji';
          e.textContent = emojis[Math.floor(Math.random()*emojis.length)];
          e.style.left = (window.innerWidth * 0.2 + Math.random() * window.innerWidth * 0.6) + 'px';
          e.style.top = (window.innerHeight * 0.55 + Math.random() * window.innerHeight * 0.2) + 'px';
          e.style.animationDelay = (Math.random() * 0.4) + 's';
          document.body.appendChild(e);
          setTimeout(()=>e.remove(), 2600);
        }
      }

      function createCoinShower(){
        const count = 48;
        for(let i = 0; i < count; i++){
          const c = document.createElement('div');
          c.className = 'coin-drop';
          c.textContent = '🪙';
          c.style.left = (window.innerWidth * 0.15 + Math.random() * window.innerWidth * 0.7) + 'px';
          c.style.top = (Math.random() * 40 - 60) + 'px';
          c.style.animationDelay = (Math.random() * 0.35) + 's';
          c.style.animationDuration = (2.2 + Math.random() * 0.8) + 's';
          document.body.appendChild(c);
          setTimeout(()=>c.remove(), 3200);
        }
      }

      function createBackgroundBurst(){
        const b = document.createElement('div');
        b.className = 'celebration-burst';
        document.body.appendChild(b);
        setTimeout(()=>b.remove(), 1300);
      }

      function createStickerBadge(){
        const messages = ['Awesome!', 'Great job!', 'You did it!', 'Super star!', 'High five!'];
        const b = document.createElement('div');
        b.className = 'sticker-badge';
        b.textContent = messages[Math.floor(Math.random()*messages.length)];
        document.body.appendChild(b);
        setTimeout(()=>b.remove(), 1500);
      }

      function createCelebration(){
        createConfetti(2);
        createBackgroundBurst();
        createCoinShower();
        createEmojiBurst();
        createStickerBadge();
      }

      function generateRandomPuzzle(){
        const puzzleTypes = ['maze', 'wordsearch', 'matching'];
        const randomType = puzzleTypes[Math.floor(Math.random() * puzzleTypes.length)];
        
        if(puzzleContainer){
          puzzleContainer.innerHTML = '';
          
          if(randomType === 'maze'){
            generateMaze();
          } else if(randomType === 'wordsearch'){
            generateWordsearch();
          } else if(randomType === 'matching'){
            generateMatching();
          }
        }
      }

      function generateMaze(){
        const mazeHTML = `
          <h2 style="color:#1fa7a7; margin-top:0;">🧩 Maze</h2>
          <svg width="100%" height="300" style="border:2px solid #1fa7a7; border-radius:8px;" viewBox="0 0 200 300">
            <!-- Simple maze pattern -->
            <path d="M 10 10 L 190 10 L 190 290 L 10 290 Z" fill="none" stroke="#1fa7a7" stroke-width="3"/>
            <path d="M 40 50 L 40 150 L 160 150" fill="none" stroke="#1fa7a7" stroke-width="2"/>
            <path d="M 60 100 L 160 100" fill="none" stroke="#1fa7a7" stroke-width="2"/>
            <path d="M 80 150 L 80 250" fill="none" stroke="#1fa7a7" stroke-width="2"/>
            <path d="M 120 50 L 120 200 L 40 200" fill="none" stroke="#1fa7a7" stroke-width="2"/>
            <circle cx="20" cy="20" r="5" fill="#ff6b6b"/>
            <circle cx="180" cy="280" r="5" fill="#51cf66"/>
            <text x="10" y="35" font-size="12" fill="#1fa7a7">Start</text>
            <text x="150" y="270" font-size="12" fill="#1fa7a7">End</text>
          </svg>
          <p style="color:#1fa7a7; margin-top:10px; font-size:14px;">Help find the way from Start (🔴) to End (🟢)!</p>
        `;
        puzzleContainer.innerHTML = mazeHTML;
      }

      function generateWordsearch(){
        const words = ['CALM', 'BREATHE', 'PEACE', 'RELAX', 'HAPPY'];
        const gridSize = 8;
        const grid = Array(gridSize).fill().map(() => Array(gridSize).fill('?'));
        
        // Place some words (simplified)
        grid[0][0] = 'C'; grid[0][1] = 'A'; grid[0][2] = 'L'; grid[0][3] = 'M';
        grid[2][0] = 'B'; grid[2][1] = 'R'; grid[2][2] = 'E'; grid[2][3] = 'A'; grid[2][4] = 'T'; grid[2][5] = 'H'; grid[2][6] = 'E';
        grid[4][0] = 'P'; grid[4][1] = 'E'; grid[4][2] = 'A'; grid[4][3] = 'C'; grid[4][4] = 'E';
        
        // Fill rest with random letters
        for(let i = 0; i < gridSize; i++){
          for(let j = 0; j < gridSize; j++){
            if(grid[i][j] === '?'){
              grid[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
            }
          }
        }
        
        let tableHTML = '<h2 style="color:#1fa7a7; margin-top:0;">🔤 Word Search</h2>';
        tableHTML += '<p style="color:#1fa7a7; margin-bottom:10px; font-size:14px;">Find and click the words: CALM, BREATHE, PEACE, RELAX, HAPPY</p>';
        tableHTML += '<table id="wordsearchTable" style="margin:0 auto; border-collapse:collapse;">';
        
        for(let i = 0; i < gridSize; i++){
          tableHTML += '<tr>';
          for(let j = 0; j < gridSize; j++){
            tableHTML += `<td class="wordsearch-cell" data-row="${i}" data-col="${j}" style="border:1px solid #1fa7a7; width:35px; height:35px; text-align:center; color:#1fa7a7; font-weight:bold; cursor:pointer; user-select:none; background:#fff; transition: background 0.2s;" onmouseover="this.style.background='#dff3f3';" onmouseout="if(!this.classList.contains('highlighted')) this.style.background='white';">${grid[i][j]}</td>`;
          }
          tableHTML += '</tr>';
        }
        tableHTML += '</table>';
        
        puzzleContainer.innerHTML = tableHTML;
        
        // Add click handlers for highlighting
        const cells = document.querySelectorAll('.wordsearch-cell');
        let selectedCells = [];
        
        cells.forEach(cell => {
          cell.addEventListener('click', function() {
            this.classList.toggle('highlighted');
            this.style.background = this.classList.contains('highlighted') ? '#FFD700' : 'white';
            
            // Optional: flash effect
            if(this.classList.contains('highlighted')){
              this.style.transition = 'transform 0.1s';
              this.style.transform = 'scale(1.1)';
              setTimeout(() => {
                this.style.transform = 'scale(1)';
              }, 100);
            }
          });
        });
      }

      function generateMatching(){
        const pairs = [
          { emoji: '😊', word: 'Happy' },
          { emoji: '😴', word: 'Tired' },
          { emoji: '😢', word: 'Sad' },
          { emoji: '😡', word: 'Angry' }
        ];
        
        let matchHTML = '<h2 style="color:#1fa7a7; margin-top:0;">🎯 Match the Pairs</h2>';
        matchHTML += '<p style="color:#1fa7a7; margin-bottom:10px; font-size:14px;">Match the emojis with the words!</p>';
        matchHTML += '<div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; max-width:300px; margin:0 auto;">';
        
        // Shuffle pairs
        const shuffled = [...pairs].sort(() => Math.random() - 0.5);
        
        pairs.forEach((pair, i) => {
          matchHTML += `<div style="background:#e8f5f5; border:2px solid #1fa7a7; border-radius:8px; padding:10px; text-align:center; cursor:pointer; user-select:none;" onclick="this.style.background='#b7e3e3';"><span style="font-size:32px;">${pair.emoji}</span></div>`;
        });
        
        matchHTML += '</div><div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; max-width:300px; margin:16px auto 0;">';
        
        shuffled.forEach((pair, i) => {
          matchHTML += `<div style="background:#e8f5f5; border:2px solid #1fa7a7; border-radius:8px; padding:10px; text-align:center; cursor:pointer; user-select:none;" onclick="this.style.background='#b7e3e3';">${pair.word}</div>`;
        });
        
        matchHTML += '</div>';
        puzzleContainer.innerHTML = matchHTML;
      }

      // Drawing Application
      const drawingApp = {
        canvas: null,
        ctx: null,
        isDrawing: false,
        currentColor: '#4ECDC4',
        brushSize: 5,
        isEraser: false,
        lastX: 0,
        lastY: 0,
        
        init: function() {
          this.canvas = document.getElementById('drawingCanvas');
          this.ctx = this.canvas.getContext('2d');
          this.setupEventListeners();
          this.clearCanvas();
        },
        
        setupEventListeners: function() {
          const self = this;
          
          // Mouse events
          this.canvas.addEventListener('mousedown', (e) => self.startDrawing(e));
          this.canvas.addEventListener('mousemove', (e) => self.draw(e));
          this.canvas.addEventListener('mouseup', () => self.stopDrawing());
          this.canvas.addEventListener('mouseout', () => self.stopDrawing());
          
          // Touch events for mobile
          this.canvas.addEventListener('touchstart', (e) => self.startDrawing(e));
          this.canvas.addEventListener('touchmove', (e) => self.draw(e));
          this.canvas.addEventListener('touchend', () => self.stopDrawing());
          
          // Color buttons
          document.getElementById('colorRed').addEventListener('click', () => self.setColor('#FF6B6B'));
          document.getElementById('colorBlue').addEventListener('click', () => self.setColor('#4ECDC4'));
          document.getElementById('colorGreen').addEventListener('click', () => self.setColor('#95E1D3'));
          document.getElementById('colorYellow').addEventListener('click', () => self.setColor('#FFE66D'));
          document.getElementById('colorPurple').addEventListener('click', () => self.setColor('#C7B3E5'));
          document.getElementById('colorBlack').addEventListener('click', () => self.setColor('#333'));
        },
        
        getMousePos: function(e) {
          const rect = this.canvas.getBoundingClientRect();
          const scaleX = this.canvas.width / rect.width;
          const scaleY = this.canvas.height / rect.height;
          
          let x, y;
          if (e.touches) {
            x = (e.touches[0].clientX - rect.left) * scaleX;
            y = (e.touches[0].clientY - rect.top) * scaleY;
          } else {
            x = (e.clientX - rect.left) * scaleX;
            y = (e.clientY - rect.top) * scaleY;
          }
          return { x, y };
        },
        
        startDrawing: function(e) {
          e.preventDefault();
          this.isDrawing = true;
          const pos = this.getMousePos(e);
          this.lastX = pos.x;
          this.lastY = pos.y;
          
          if (this.isEraser) {
            this.ctx.clearRect(pos.x - this.brushSize/2, pos.y - this.brushSize/2, this.brushSize, this.brushSize);
          } else {
            this.ctx.beginPath();
            this.ctx.moveTo(pos.x, pos.y);
          }
        },
        
        draw: function(e) {
          if (!this.isDrawing) return;
          e.preventDefault();
          
          const pos = this.getMousePos(e);
          
          if (this.isEraser) {
            this.eraseStroke(this.lastX, this.lastY, pos.x, pos.y);
          } else {
            this.ctx.strokeStyle = this.currentColor;
            this.ctx.lineWidth = this.brushSize;
            this.ctx.lineCap = 'round';
            this.ctx.lineJoin = 'round';
            this.ctx.lineTo(pos.x, pos.y);
            this.ctx.stroke();
          }
          
          this.lastX = pos.x;
          this.lastY = pos.y;
        },
        
        eraseStroke: function(x0, y0, x1, y1) {
          // Create a smooth erasing stroke between two points
          const dx = x1 - x0;
          const dy = y1 - y0;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const steps = Math.ceil(distance);
          
          for (let i = 0; i <= steps; i++) {
            const t = steps > 0 ? i / steps : 0;
            const x = x0 + dx * t;
            const y = y0 + dy * t;
            this.ctx.clearRect(x - this.brushSize/2, y - this.brushSize/2, this.brushSize, this.brushSize);
          }
        },
        
        stopDrawing: function() {
          this.isDrawing = false;
          if (!this.isEraser) {
            this.ctx.closePath();
          }
        },
        
        setColor: function(color) {
          this.currentColor = color;
          this.isEraser = false;
          document.getElementById('eraserBtn').style.background = '#dff3f3';
          document.getElementById('eraserBtn').style.color = '#1fa7a7';
          // Update color button borders
          document.querySelectorAll('.color-btn').forEach(btn => {
            btn.style.borderColor = '#999';
            btn.style.borderWidth = '2px';
          });
          event.target.style.borderColor = '#333';
          event.target.style.borderWidth = '3px';
        },
        
        toggleEraser: function() {
          this.isEraser = !this.isEraser;
          if (this.isEraser) {
            document.getElementById('eraserBtn').style.background = '#FF6B6B';
            document.getElementById('eraserBtn').style.color = 'white';
          } else {
            document.getElementById('eraserBtn').style.background = '#dff3f3';
            document.getElementById('eraserBtn').style.color = '#1fa7a7';
          }
        },
        
        updateBrushSize: function() {
          this.brushSize = parseInt(document.getElementById('brushSize').value);
        },
        
        clearCanvas: function() {
          this.ctx.fillStyle = '#fff';
          this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
          this.isEraser = false;
          document.getElementById('eraserBtn').style.background = '#dff3f3';
          document.getElementById('eraserBtn').style.color = '#1fa7a7';
        }
      };

      // Build a 5-pointed star divided into 5 segments
      function buildDailyStar(svg, dayIndex){
        // Star points (5 outer points, 5 inner points)
        const cx = 50, cy = 50;
        const outerRadius = 45, innerRadius = 18;
        const points = [];
        for(let i = 0; i < 10; i++){
          const angle = (i * 36 - 90) * Math.PI / 180;
          const r = i % 2 === 0 ? outerRadius : innerRadius;
          points.push({ x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) });
        }

        // Create 5 segments, each containing 2 star points
        for(let i = 0; i < 5; i++){
          const segmentIndex = (dayIndex * 5) + i;
          const j = i * 2;
          const p1 = points[j];
          const p2 = points[(j + 1) % 10];
          const p3 = points[(j + 2) % 10];
          
          const d = `M ${cx} ${cy} L ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Z`;
          
          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', d);
          path.setAttribute('data-index', segmentIndex.toString());
          path.classList.add('star-segment');
          
          path.addEventListener('click', function(){
            if(!path.classList.contains('flashing')) return;
            activeStarIndex = segmentIndex;
            openStep(segmentIndex % 5);
          });
          
          svg.appendChild(path);
        }
      }

      function setActiveStarIndexFromDom(){
        const flashing = document.querySelector('.star-segment.flashing');
        if(flashing){ 
          activeStarIndex = parseInt(flashing.dataset.index || '0', 10);
          return;
        }
        const next = document.querySelector('.star-segment:not(.completed)');
        if(next){ 
          activeStarIndex = parseInt(next.dataset.index || '0', 10);
          next.classList.add('flashing');
          return;
        }
        activeStarIndex = 0;
      }

      function loadStarsFromStorage(){
        if(!starElements || !starElements.length) return;
        const count = Math.min(completedCount, starElements.length);
        starElements.forEach(function(star, index){
          if(index < count){
            star.classList.add('completed');
            star.classList.remove('flashing');
          } else {
            star.classList.remove('completed');
          }
        });
        if(count < starElements.length){
          starElements[count].classList.add('flashing');
        }
        activeStarIndex = count;
        updateCoinGlow();
      }

      function openStep(stepIndex){
        if(stepIndex === 0){
          homeScreen.style.display = 'none';
          checkinScreen.style.display = 'block';
          return;
        }
        if(stepIndex === 1){
          homeScreen.style.display = 'none';
          mindfulnessScreen.style.display = 'block';
          setMindfulnessActivity();
          return;
        }
        if(stepIndex === 2){
          homeScreen.style.display = 'none';
          gratitudeScreen.style.display = 'block';
          return;
        }
        if(stepIndex === 3){
          homeScreen.style.display = 'none';
          getMovingScreen.style.display = 'block';
          setMovingActivity();
          return;
        }
        if(stepIndex === 4){
          homeScreen.style.display = 'none';
          amazingMeScreen.style.display = 'block';
          return;
        }
      }

      function advanceStar(){
        const current = starElements[activeStarIndex];
        if(current){
          current.classList.remove('flashing');
          current.classList.add('completed');
        }
        completedCount = document.querySelectorAll('.star-segment.completed').length;
        localStorage.setItem('completedStars', completedCount.toString());
        
        // Update speech bubble after first star only
        if(completedCount === 1 && homeGreetingEl){
          homeGreetingEl.textContent = 'Thank you so much for sharing!';
          homeGreetingEl.classList.add('lowered');
        }
        
        // Daily completion message is shown in the celebration overlay
        
        const next = starElements[activeStarIndex + 1];
        if(next){ next.classList.add('flashing'); }
        updateCoinGlow();
        if((activeStarIndex + 1) % 5 === 0){ showDailyComplete(); }
      }

      // Initialize daily stars
      const dailyStarSvgs = document.querySelectorAll('.daily-star');
      dailyStarSvgs.forEach(function(svg, dayIndex){
        buildDailyStar(svg, dayIndex);
      });
      starElements = Array.from(document.querySelectorAll('.star-segment'));
      loadStarsFromStorage();

      if(navSleep){ navSleep.onclick = function(){ showScreen(sleepScreen); }; }
      if(navToolbox){ navToolbox.onclick = function(){ showScreen(toolboxScreen); }; }
      if(navHelp){ navHelp.onclick = function(){ showScreen(helpScreen); }; }
      if(navPet){
        navPet.onclick = function(){
          const stage = localStorage.getItem('zenzyStage') || 'egg';
          if(stage === 'adopted'){
            updateShopSectionsVisibility();
            updateCounts();
            enableZenzyAvatarDrag();
            updateHealthBars();
            showScreen(petShop);
          } else {
            showScreen(zenzyPage);
          }
        };
      }
      if(navQuests){ navQuests.onclick = function(){ showScreen(questsScreen); }; }
      if(navWorry){ navWorry.onclick = function(){ showScreen(worryManager); }; }
      if(navHome){ navHome.onclick = function(){ showScreen(homeScreen); }; }
      if(sleepMusicBtn){ sleepMusicBtn.onclick = function(){ showScreen(sleepMusicScreen); }; }
      if(sleepMeditationBtn){ sleepMeditationBtn.onclick = function(){ showScreen(sleepMeditationScreen); }; }
      if(sleepStoryBtn){ sleepStoryBtn.onclick = function(){ showScreen(sleepStoryScreen); }; }
      if(questDetailBack){ questDetailBack.onclick = function(){ showScreen(questsScreen); }; }

      if(completeEmotionsMatching){
        completeEmotionsMatching.onclick = function(){
          const emotionsData = loadQuestState('emotions');
          emotionsData[1] = true; // Mark second segment as complete
          saveQuestState('emotions', emotionsData);
          completeEmotionsMatching.style.display = 'none';
          showCelebration(function(){
            emotionsMatchingScreen.style.display = 'none';
            showScreen(questsScreen);
          });
        };
      }

      if(completeHappiness){
        completeHappiness.onclick = function(){
          const socialData = loadQuestState('social');
          socialData[1] = true; // Mark second segment as complete
          saveQuestState('social', socialData);
          showCelebration(function(){
            happinessScreen.style.display = 'none';
            showScreen(questsScreen);
          });
        };
      }

      if(completeEmotionActivity){
        completeEmotionActivity.onclick = function(){
          showCelebration(function(){
            emotionActivityScreen.style.display = 'none';
            showScreen(questsScreen);
          });
        };
      }

      if(startSocialDetective){
        startSocialDetective.onclick = function(){
          socialDetectiveIntro.style.display = 'none';
          showScreen(questsScreen);
        };
      }

      if(completeSocialActivity){
        completeSocialActivity.onclick = function(){
          showCelebration(function(){
            socialActivityScreen.style.display = 'none';
            showScreen(questsScreen);
          });
        };
      }

      if(startFriendshipDetective){
        startFriendshipDetective.onclick = function(){
          friendshipDetectiveIntro.style.display = 'none';
          showScreen(questsScreen);
        };
      }

      if(startFeelingDetective){
        startFeelingDetective.onclick = function(){
          feelingDetectiveIntro.style.display = 'none';
          showScreen(questsScreen);
        };
      }

      if(startCommunicationDetective){
        startCommunicationDetective.onclick = function(){
          communicationDetectiveIntro.style.display = 'none';
          showScreen(questsScreen);
        };
      }

      if(completeFriendshipActivity){
        completeFriendshipActivity.onclick = function(){
          showCelebration(function(){
            friendshipActivityScreen.style.display = 'none';
            showScreen(questsScreen);
          });
        };
      }

      if(completeFeelingActivity){
        completeFeelingActivity.onclick = function(){
          showCelebration(function(){
            feelingActivityScreen.style.display = 'none';
            showScreen(questsScreen);
          });
        };
      }

      if(completeCommunicationActivity){
        completeCommunicationActivity.onclick = function(){
          showCelebration(function(){
            communicationActivityScreen.style.display = 'none';
            showScreen(questsScreen);
          });
        };
      }

      if(startIdentityDetective){
        startIdentityDetective.onclick = function(){
          identityDetectiveIntro.style.display = 'none';
          showScreen(questsScreen);
        };
      }

      if(completeIdentityActivity){
        completeIdentityActivity.onclick = function(){
          showCelebration(function(){
            identityActivityScreen.style.display = 'none';
            showScreen(questsScreen);
          });
        };
      }

      let problemNoTimeout = null;
      const shareProblemBtn = document.getElementById('shareProblemBtn');
      const problemSizeScreen = document.getElementById('problemSize');
      const problemSizeButtons = problemSizeScreen ? problemSizeScreen.querySelectorAll('.problem-size-btn') : [];
      
      if(shareProblemBtn){
        shareProblemBtn.onclick = function(){
          if(problemText && problemText.value.trim()){
            showScreen(problemSizeScreen);
          }
        };
      }
      
      if(problemSizeButtons && problemSizeButtons.length){
        problemSizeButtons.forEach(function(btn){
          btn.addEventListener('click', function(e){
            e.preventDefault();
            e.stopPropagation();
            showScreen(problemActionsScreen);
          });
        });
      }
      if(problemYes){ problemYes.onclick = function(){ showScreen(problemActionsScreen); }; }
      if(problemNo){
        problemNo.onclick = function(){
          showScreen(problemNoScreen);
          if(problemNoTimeout){ clearTimeout(problemNoTimeout); }
          problemNoTimeout = setTimeout(function(){
            showScreen(redActivitiesScreen);
          }, 2500);
        };
      }
      if(problemChoiceButtons && problemChoiceButtons.length){
        problemChoiceButtons.forEach(function(btn){
          btn.onclick = function(){
            showCelebration(function(){
              showScreen(petShop);
            });
          };
        });
      }

      if(worrySubmit){
        worrySubmit.onclick = function(){
          showScreen(distortionsScreen);
        };
      }
      if(distortionButtons && distortionButtons.length){
        distortionButtons.forEach(function(btn){
          btn.onclick = function(){
            showScreen(balancedThoughtScreen);
          };
        });
      }
      if(balancedThoughtSubmit){
        balancedThoughtSubmit.onclick = function(){
          showCelebration(function(){
            showScreen(homeScreen);
          });
        };
      }

      if(thermoSegments && thermoSegments.length){
        thermoSegments.forEach(function(seg){
          seg.onclick = function(){
            if(toolboxMsg){ toolboxMsg.textContent = `${seg.dataset.label} zone selected`; }
            if(seg.dataset.label === 'Red'){ showScreen(redActivitiesScreen); }
            if(seg.dataset.label === 'Green'){ showScreen(greenActivitiesScreen); }
            if(seg.dataset.label === 'Blue'){ showScreen(blueActivitiesScreen); }
          };
        });
      }

      if(redActivityButtons && redActivityButtons.length){
        redActivityButtons.forEach(function(btn){
          btn.onclick = function(){ showModal(redPromptModal); };
        });
      }

      if(red54321Btn){
        red54321Btn.onclick = function(){
          fromRedActivities = true;
          showScreen(grounding54321Screen);
        };
      }

      if(deepBreathsBtn){
        deepBreathsBtn.onclick = function(){
          // Pick a random breathing exercise
          const breathingExercises = ['breathing', 'hotChocolate', 'square'];
          const randomExercise = breathingExercises[Math.floor(Math.random() * breathingExercises.length)];
          homeScreen.style.display = 'none';
          mindfulnessScreen.style.display = 'block';
          setMindfulnessActivity(randomExercise);
        };
      }

      if(puzzleBtn){
        puzzleBtn.onclick = function(){
          generateRandomPuzzle();
          showScreen(puzzleScreen);
        };
      }

      if(exerciseBtn){
        exerciseBtn.onclick = function(){
          showScreen(exerciseOptionScreen);
        };
      }

      if(drawBtn){
        drawBtn.onclick = function(){
          showScreen(drawingScreen);
          setTimeout(() => {
            drawingApp.init();
          }, 100);
        };
      }

      if(completePuzzle){
        completePuzzle.onclick = function(){
          showCelebration(function(){
            showScreen(homeScreen);
          }, 1000);
        };
      }

      if(completeDrawing){
        completeDrawing.onclick = function(){
          showCelebration(function(){
            showScreen(homeScreen);
          });
        };
      }

      if(jumpingJacksBtn){
        jumpingJacksBtn.onclick = function(){
          showScreen(getMovingScreen);
          startTimer.style.display = 'none';
          let timeLeft = 30;
          const timerDisplay = document.getElementById('timer');
          movingPrompt.textContent = '🤸 Do 30 seconds of jumping jacks!';
          timerDisplay.textContent = timeLeft;
          const iv = setInterval(function(){
            timeLeft--;
            timerDisplay.textContent = timeLeft;
            if(timeLeft <= 0){
              clearInterval(iv);
              if(soundEnabled){
                playBeep(800, 100);
                setTimeout(function(){ playBeep(800, 100); }, 150);
                setTimeout(function(){ playBeep(800, 100); }, 300);
              }
              getMovingScreen.style.display = 'none';
              showCelebration(function(){
                homeScreen.style.display = 'block';
                timerDisplay.textContent = '60';
                startTimer.style.display = 'inline-block';
                advanceStar();
              });
            }
          }, 1000);
        };
      }

      if(danceBtn){
        danceBtn.onclick = function(){
          showScreen(getMovingScreen);
          startTimer.style.display = 'none';
          let timeLeft = 30;
          const timerDisplay = document.getElementById('timer');
          movingPrompt.textContent = '🕺 Do 30 seconds of dancing!';
          timerDisplay.textContent = timeLeft;
          const iv = setInterval(function(){
            timeLeft--;
            timerDisplay.textContent = timeLeft;
            if(timeLeft <= 0){
              clearInterval(iv);
              if(soundEnabled){
                playBeep(800, 100);
                setTimeout(function(){ playBeep(800, 100); }, 150);
                setTimeout(function(){ playBeep(800, 100); }, 300);
              }
              getMovingScreen.style.display = 'none';
              showCelebration(function(){
                homeScreen.style.display = 'block';
                timerDisplay.textContent = '60';
                startTimer.style.display = 'inline-block';
                advanceStar();
              });
            }
          }, 1000);
        };
      }

      if(joggingBtn){
        joggingBtn.onclick = function(){
          showScreen(getMovingScreen);
          startTimer.style.display = 'none';
          let timeLeft = 30;
          const timerDisplay = document.getElementById('timer');
          movingPrompt.textContent = '🏃 Do 30 seconds of jogging on the spot!';
          timerDisplay.textContent = timeLeft;
          const iv = setInterval(function(){
            timeLeft--;
            timerDisplay.textContent = timeLeft;
            if(timeLeft <= 0){
              clearInterval(iv);
              if(soundEnabled){
                playBeep(800, 100);
                setTimeout(function(){ playBeep(800, 100); }, 150);
                setTimeout(function(){ playBeep(800, 100); }, 300);
              }
              getMovingScreen.style.display = 'none';
              showCelebration(function(){
                homeScreen.style.display = 'block';
                timerDisplay.textContent = '60';
                startTimer.style.display = 'inline-block';
                advanceStar();
              });
            }
          }, 1000);
        };
      }

      if(stretchBtn){
        stretchBtn.onclick = function(){
          showScreen(getMovingScreen);
          startTimer.style.display = 'none';
          let timeLeft = 30;
          const timerDisplay = document.getElementById('timer');
          movingPrompt.textContent = '🧘 Do 30 seconds of stretching!';
          timerDisplay.textContent = timeLeft;
          const iv = setInterval(function(){
            timeLeft--;
            timerDisplay.textContent = timeLeft;
            if(timeLeft <= 0){
              clearInterval(iv);
              if(soundEnabled){
                playBeep(800, 100);
                setTimeout(function(){ playBeep(800, 100); }, 150);
                setTimeout(function(){ playBeep(800, 100); }, 300);
              }
              getMovingScreen.style.display = 'none';
              showCelebration(function(){
                homeScreen.style.display = 'block';
                timerDisplay.textContent = '60';
                startTimer.style.display = 'inline-block';
                advanceStar();
              });
            }
          }, 1000);
        };
      }

      if(redYes){
        redYes.onclick = function(){ 
          hideModal(redPromptModal); 
          showCelebration(function(){
            showScreen(homeScreen);
          });
        }; 
      }
      if(redABit){ redABit.onclick = function(){ hideModal(redPromptModal); if(redResultText){ redResultText.textContent = 'Nice! Keep going if you want.'; } if(redResultPoints){ redResultPoints.textContent = ''; } showModal(redResultModal); }; }
      if(redNo){ redNo.onclick = function(){ hideModal(redPromptModal); if(redResultText){ redResultText.textContent = 'Try a different activity.'; } if(redResultPoints){ redResultPoints.textContent = ''; } showModal(redResultModal); }; }
      if(redResultOk){
        redResultOk.onclick = function(){
          const message = redResultText ? redResultText.textContent : '';
          hideModal(redResultModal);
          if(message.indexOf('Try a different activity') === 0){ showScreen(redActivitiesScreen); }
          if(message.indexOf('Well done!') === 0){ showScreen(homeScreen); }
        };
      }

      if(greenActivityButtons && greenActivityButtons.length){
        greenActivityButtons.forEach(function(btn){
          btn.onclick = function(){
            showCelebration(function(){
              showScreen(homeScreen);
            });
          };
        });
      }

      if(blueActivityButtons && blueActivityButtons.length){
        blueActivityButtons.forEach(function(btn){
          btn.onclick = function(){ showModal(bluePromptModal); };
        });
      }

      if(blueYes){ 
        blueYes.onclick = function(){ 
          hideModal(bluePromptModal); 
          showCelebration(function(){
            showScreen(homeScreen);
          });
        }; 
      }
      if(blueABit){ blueABit.onclick = function(){ hideModal(bluePromptModal); if(blueResultText){ blueResultText.textContent = 'Nice! Keep going if you want.'; } if(blueResultPoints){ blueResultPoints.textContent = ''; } showModal(blueResultModal); }; }
      if(blueNo){ blueNo.onclick = function(){ hideModal(bluePromptModal); if(blueResultText){ blueResultText.textContent = 'Try a different activity.'; } if(blueResultPoints){ blueResultPoints.textContent = ''; } showModal(blueResultModal); }; }
      if(blueResultOk){
        blueResultOk.onclick = function(){
          const message = blueResultText ? blueResultText.textContent : '';
          hideModal(blueResultModal);
          if(message.indexOf('Try a different activity') === 0){ showScreen(blueActivitiesScreen); }
          if(message.indexOf('Well done!') === 0){ showScreen(homeScreen); }
        };
      }

      if(questWheels && questWheels.length){
        questWheels.forEach(function(svg){ buildQuestWheel(svg); });
      }

      // Add flashing to Social Detective title
      const questTitles = document.querySelectorAll('.quest-title');
      questTitles.forEach(function(title){
        if(title.textContent === 'Social Detective'){
          title.classList.add('flashing');
        }
      });

      // feelings -> reason
      checkinFeelings.forEach(function(btn){ btn.onclick = function(){ checkinScreen.style.display='none'; reasonScreen.style.display='block'; }; });

      // submit reason
      submitReason.onclick = function(){
        reasonScreen.style.display='none';
        showCelebration(function(){
          homeScreen.style.display='block';
          advanceStar();
        }, 10, 'Thank you so much for sharing 💛');
      };

      let breathingTimer = null;
      let squareTimer = null;
      let breathCount = 0;
      let hotChocolateTimer = null;
      
      function startBreathingCycle(){
        stopBreathingCycle();
        stopSquareCycle();
        if(!breathingText) return;
        breathCount = 0;
        const cycleMs = 6000;
        const half = cycleMs / 2;
        const pause = 2000;
        const run = function(){
          breathingText.textContent = 'Breathe in';
          breathingText.classList.add('flash');
          setTimeout(function(){
            breathingText.textContent = '';
            breathingText.classList.remove('flash');
            setTimeout(function(){
              breathingText.textContent = 'Breathe out';
              setTimeout(function(){
                breathCount++;
                if(breathCount >= 5){
                  stopBreathingCycle();
                  mindfulnessScreen.style.display='none';
                  showCelebration(function(){
                    homeScreen.style.display='block';
                    advanceStar();
                  });
                }
              }, half - pause);
            }, pause);
          }, half);
        };
        run();
        breathingTimer = setInterval(run, cycleMs + pause);
      }

      function stopBreathingCycle(){
        if(breathingTimer){ clearInterval(breathingTimer); breathingTimer = null; }
        breathCount = 0;
      }

      function playBeep(frequency, duration){
        if(!soundEnabled) return;
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration / 1000);
      }

      function startHotChocolateBreathing(){
        if(hotChocolateTimer){ clearInterval(hotChocolateTimer); hotChocolateTimer = null; }
        if(!hotChocolateText) return;
        let count = 0;
        const cycleMs = 6000;
        const half = cycleMs / 2;
        const pause = 2000;
        const run = function(){
          hotChocolateText.textContent = 'Breathe in the smell...';
          hotChocolateText.classList.add('flash');
          setTimeout(function(){
            hotChocolateText.textContent = '';
            hotChocolateText.classList.remove('flash');
            setTimeout(function(){
              hotChocolateText.textContent = 'Breathe out to cool it down';
              setTimeout(function(){
                count++;
                if(count >= 5){
                  if(hotChocolateTimer){ clearInterval(hotChocolateTimer); hotChocolateTimer = null; }
                  hotChocolateScreen.style.display='none';
                  showCelebration(function(){
                    homeScreen.style.display='block';
                    advanceStar();
                  });
                }
              }, half - pause);
            }, pause);
          }, half);
        };
        run();
        hotChocolateTimer = setInterval(run, cycleMs + pause);
      }

      function startSquareCycle(){
        stopSquareCycle();
        if(!squareSides || !squareSides.length) return;
        let index = 0;
        const activate = function(){
          squareSides.forEach(function(side, i){ side.classList.toggle('active', i === index); });
          index = (index + 1) % squareSides.length;
        };
        activate();
        squareTimer = setInterval(activate, 4000);
      }

      function stopSquareCycle(){
        if(squareTimer){ clearInterval(squareTimer); squareTimer = null; }
        if(squareSides && squareSides.length){ squareSides.forEach(function(side){ side.classList.remove('active'); }); }
      }

      function showScreen(screen){
        if(allScreens && allScreens.length){
          allScreens.forEach(function(s){ s.style.display = 'none'; });
        }
        if(screen){ screen.style.display = 'block'; }
        stopSquareCycle();
        stopBreathingCycle();
      }

      function showModal(modal){
        if(modal){ modal.style.display = 'flex'; }
      }

      function hideModal(modal){
        if(modal){ modal.style.display = 'none'; }
      }

      function loadQuestState(id){
        const raw = localStorage.getItem(`quest_${id}`);
        if(raw){
          try{
            const data = JSON.parse(raw);
            if(Array.isArray(data) && data.length === 10) return data;
          }catch(e){}
        }
        return new Array(10).fill(false);
      }

      function saveQuestState(id, state){
        localStorage.setItem(`quest_${id}`, JSON.stringify(state));
      }

      function updateQuestFlashing(svg, state){
        const segments = svg.querySelectorAll('.quest-segment');
        segments.forEach(function(seg){ seg.classList.remove('flashing'); });
        const nextIndex = state.indexOf(false);
        if(nextIndex >= 0 && segments[nextIndex]){
          segments[nextIndex].classList.add('flashing');
        }
      }

      function showEmotionsMatching(){
        const emotions = [
          { label: 'Happy', emoji: '😊' },
          { label: 'Sad', emoji: '😢' },
          { label: 'Angry', emoji: '😠' },
          { label: 'Excited', emoji: '🤩' },
          { label: 'Scared', emoji: '😨' },
          { label: 'Calm', emoji: '😌' },
          { label: 'Confused', emoji: '😕' },
          { label: 'Proud', emoji: '�' }
        ];
        
        // Shuffle emojis for matching challenge
        const shuffledEmojis = [...emotions].sort(() => Math.random() - 0.5);
        
        emotionsMatchingContainer.innerHTML = '';
        let selectedWord = null;
        let selectedEmoji = null;
        let matchedPairs = [];
        const needed = emotions.length;
        
        // Create left column (words)
        const wordsColumn = document.createElement('div');
        wordsColumn.style.cssText = 'display: flex; flex-direction: column; gap: 12px;';
        
        emotions.forEach((emotion, i) => {
          const wordBox = document.createElement('div');
          wordBox.style.cssText = 'padding: 12px; background: #f0f9f9; border-radius: 8px; border: 2px solid #ddd; cursor: pointer; transition: all 0.3s; text-align: center; color: #1fa7a7; font-weight: 600;';
          wordBox.textContent = emotion.label;
          wordBox.dataset.word = emotion.label;
          wordBox.dataset.emoji = emotion.emoji;
          
          wordBox.addEventListener('click', function() {
            if(matchedPairs.includes(this.dataset.word)) return;
            
            // Deselect previous word
            if(selectedWord && selectedWord !== this){
              selectedWord.style.background = '#f0f9f9';
              selectedWord.style.borderColor = '#ddd';
            }
            
            // Select this word
            selectedWord = this;
            this.style.background = '#fff5e1';
            this.style.borderColor = '#ffa500';
            
            // Check for match
            if(selectedEmoji){
              checkMatch();
            }
          });
          
          wordsColumn.appendChild(wordBox);
        });
        
        // Create right column (emojis)
        const emojisColumn = document.createElement('div');
        emojisColumn.style.cssText = 'display: flex; flex-direction: column; gap: 12px;';
        
        shuffledEmojis.forEach((emotion, i) => {
          const emojiBox = document.createElement('div');
          emojiBox.style.cssText = 'display: flex; align-items: center; justify-content: center; padding: 12px; background: #f0f9f9; border-radius: 8px; border: 2px solid #ddd; cursor: pointer; transition: all 0.3s; font-size: 32px;';
          emojiBox.textContent = emotion.emoji;
          emojiBox.dataset.emoji = emotion.emoji;
          emojiBox.dataset.word = emotion.label;
          
          emojiBox.addEventListener('click', function() {
            if(matchedPairs.includes(this.dataset.word)) return;
            
            // Deselect previous emoji
            if(selectedEmoji && selectedEmoji !== this){
              selectedEmoji.style.background = '#f0f9f9';
              selectedEmoji.style.borderColor = '#ddd';
            }
            
            // Select this emoji
            selectedEmoji = this;
            this.style.background = '#fff5e1';
            this.style.borderColor = '#ffa500';
            
            // Check for match
            if(selectedWord){
              checkMatch();
            }
          });
          
          emojisColumn.appendChild(emojiBox);
        });
        
        function checkMatch(){
          if(selectedWord.dataset.emoji === selectedEmoji.dataset.emoji){
            // Correct match!
            selectedWord.style.background = '#d4f4dd';
            selectedWord.style.borderColor = '#4caf50';
            selectedEmoji.style.background = '#d4f4dd';
            selectedEmoji.style.borderColor = '#4caf50';
            selectedWord.style.cursor = 'default';
            selectedEmoji.style.cursor = 'default';
            
            matchedPairs.push(selectedWord.dataset.word);
            
            selectedWord = null;
            selectedEmoji = null;
            
            if(matchedPairs.length === needed){
              completeEmotionsMatching.style.display = 'inline-block';
            }
          } else {
            // Incorrect match
            selectedWord.style.background = '#ffe6e6';
            selectedWord.style.borderColor = '#ff6b6b';
            selectedEmoji.style.background = '#ffe6e6';
            selectedEmoji.style.borderColor = '#ff6b6b';
            
            setTimeout(() => {
              if(selectedWord){
                selectedWord.style.background = '#f0f9f9';
                selectedWord.style.borderColor = '#ddd';
              }
              if(selectedEmoji){
                selectedEmoji.style.background = '#f0f9f9';
                selectedEmoji.style.borderColor = '#ddd';
              }
              selectedWord = null;
              selectedEmoji = null;
            }, 800);
          }
        }
        
        emotionsMatchingContainer.appendChild(wordsColumn);
        emotionsMatchingContainer.appendChild(emojisColumn);
        
        showScreen(emotionsMatchingScreen);
      }

      function showHappinessActivity(){
        const happinessItems = ['👨‍👩‍👧‍👦 Family', '👫 Friends', '🐶 Pets', '🎮 Games', '📚 Books'];
        
        happinessOptions.innerHTML = '';
        happinessItems.forEach(item => {
          const btn = document.createElement('button');
          btn.textContent = item;
          btn.style.cssText = 'padding: 8px 12px; background: white; color: #1fa7a7; border: 2px solid #1fa7a7; border-radius: 20px; cursor: pointer; font-size: 14px; transition: all 0.3s;';
          
          btn.addEventListener('click', function() {
            if(this.style.background === 'rgb(31, 167, 167)'){
              this.style.background = 'white';
              this.style.color = '#1fa7a7';
            } else {
              this.style.background = '#1fa7a7';
              this.style.color = 'white';
            }
          });
          
          happinessOptions.appendChild(btn);
        });
        
        additionalHappiness.value = '';
        showScreen(happinessScreen);
      }

      function showEmotionActivity(emotionType, title, optionsString){
        if(emotionActivityTitle) emotionActivityTitle.textContent = title;
        if(emotionActivityPrompt) emotionActivityPrompt.textContent = `What makes you feel ${emotionType}?`;
        
        const items = optionsString.split(',').map(s => s.trim());
        
        if(emotionActivityOptions){
          emotionActivityOptions.innerHTML = '';
          items.forEach(item => {
            const btn = document.createElement('button');
            btn.textContent = item;
            btn.style.cssText = 'padding: 8px 12px; background: white; color: #1fa7a7; border: 2px solid #1fa7a7; border-radius: 20px; cursor: pointer; font-size: 14px; transition: all 0.3s;';
            
            btn.addEventListener('click', function() {
              if(this.style.background === 'rgb(31, 167, 167)'){
                this.style.background = 'white';
                this.style.color = '#1fa7a7';
              } else {
                this.style.background = '#1fa7a7';
                this.style.color = 'white';
              }
            });
            
            emotionActivityOptions.appendChild(btn);
          });
        }
        
        if(additionalEmotion) additionalEmotion.value = '';
        showScreen(emotionActivityScreen);
      }

      function showSocialActivity(title, prompt, behaviorsData){
        if(socialActivityTitle) socialActivityTitle.textContent = title;
        if(socialActivityPrompt) socialActivityPrompt.textContent = prompt;
        
        const behaviorsToSort = document.getElementById('socialBehaviorsToSort');
        const expectedColumn = document.getElementById('expectedBehaviors');
        const unexpectedColumn = document.getElementById('unexpectedBehaviors');
        const completeBtn = document.getElementById('completeSocialActivity');
        
        if(!behaviorsToSort || !expectedColumn || !unexpectedColumn) return;
        
        // Parse behaviors - format: "behavior1:expected, behavior2:unexpected, ..."
        const behaviors = behaviorsData.split(',').map(s => {
          const parts = s.trim().split(':');
          return { text: parts[0].trim(), type: parts[1].trim() };
        });
        
        // Shuffle behaviors
        const shuffled = [...behaviors].sort(() => Math.random() - 0.5);
        
        // Clear all containers
        behaviorsToSort.innerHTML = '';
        expectedColumn.innerHTML = '';
        unexpectedColumn.innerHTML = '';
        completeBtn.style.display = 'none';
        
        let sortedCount = 0;
        
        // Create behavior chips
        shuffled.forEach((behavior, index) => {
          const chip = document.createElement('div');
          chip.textContent = behavior.text;
          chip.dataset.type = behavior.type;
          chip.dataset.sorted = 'false';
          chip.style.cssText = 'padding: 8px 12px; background: white; color: #1fa7a7; border: 2px solid #1fa7a7; border-radius: 18px; cursor: pointer; font-size: 13px; font-weight: 600; transition: all 0.3s; user-select: none;';
          
          chip.addEventListener('click', function() {
            if(this.dataset.sorted === 'true') return;
            
            // Show selection prompt
            const existingPrompt = document.querySelector('.sort-prompt');
            if(existingPrompt) existingPrompt.remove();
            
            const prompt = document.createElement('div');
            prompt.className = 'sort-prompt';
            prompt.style.cssText = 'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 20px; border-radius: 16px; box-shadow: 0 8px 24px rgba(0,0,0,0.2); z-index: 100; border: 3px solid #1fa7a7; max-width: 280px; text-align: center;';
            prompt.innerHTML = `
              <p style="color: #1fa7a7; font-weight: 600; margin-bottom: 16px; font-size: 14px;">Is this behavior...</p>
              <div style="display: flex; gap: 10px; justify-content: center;">
                <button class="expected-btn" style="flex: 1; padding: 12px; background: #4caf50; color: white; border: none; border-radius: 12px; cursor: pointer; font-weight: 600; font-size: 14px;">✓ Expected</button>
                <button class="unexpected-btn" style="flex: 1; padding: 12px; background: #ff6b6b; color: white; border: none; border-radius: 12px; cursor: pointer; font-weight: 600; font-size: 14px;">✗ Unexpected</button>
              </div>
            `;
            
            const backdrop = document.createElement('div');
            backdrop.style.cssText = 'position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 99;';
            
            document.body.appendChild(backdrop);
            document.body.appendChild(prompt);
            
            const expectedBtn = prompt.querySelector('.expected-btn');
            const unexpectedBtn = prompt.querySelector('.unexpected-btn');
            
            expectedBtn.addEventListener('click', () => {
              sortBehavior(this, 'expected');
              backdrop.remove();
              prompt.remove();
            });
            
            unexpectedBtn.addEventListener('click', () => {
              sortBehavior(this, 'unexpected');
              backdrop.remove();
              prompt.remove();
            });
            
            backdrop.addEventListener('click', () => {
              backdrop.remove();
              prompt.remove();
            });
          });
          
          behaviorsToSort.appendChild(chip);
        });
        
        function sortBehavior(chip, chosenType) {
          const correctType = chip.dataset.type;
          const isCorrect = chosenType === correctType;
          
          chip.dataset.sorted = 'true';
          chip.style.cursor = 'default';
          
          // Visual feedback
          if(isCorrect) {
            chip.style.background = chosenType === 'expected' ? '#d4f4dd' : '#ffe6e6';
            chip.style.borderColor = chosenType === 'expected' ? '#4caf50' : '#ff6b6b';
            chip.style.color = chosenType === 'expected' ? '#2e7d32' : '#c62828';
          } else {
            chip.style.background = '#fff3cd';
            chip.style.borderColor = '#ffa500';
            chip.style.color = '#8b6914';
          }
          
          // Move to column
          const targetColumn = chosenType === 'expected' ? expectedColumn : unexpectedColumn;
          targetColumn.appendChild(chip);
          
          sortedCount++;
          
          // Show complete button when all sorted
          if(sortedCount === behaviors.length) {
            completeBtn.style.display = 'inline-block';
          }
        }
        
        showScreen(socialActivityScreen);
      }

      function showFriendshipActivity(scenariosData){
        if(!friendshipScenarios) return;
        
        const completeBtn = document.getElementById('completeFriendshipActivity');
        
        // Parse scenarios - format: "scenario1:healthy, scenario2:unhealthy, ..."
        const scenarios = scenariosData.map(s => {
          const parts = s.split(':');
          return { text: parts[0].trim(), type: parts[1].trim() };
        });
        
        // Clear container
        friendshipScenarios.innerHTML = '';
        completeBtn.style.display = 'none';
        
        let answeredCount = 0;
        
        // Create scenario cards
        scenarios.forEach((scenario, index) => {
          const card = document.createElement('div');
          card.style.cssText = 'background: white; border: 2px solid #1fa7a7; border-radius: 12px; padding: 12px; position: relative;';
          
          const scenarioText = document.createElement('p');
          scenarioText.textContent = scenario.text;
          scenarioText.style.cssText = 'color: #1fa7a7; margin: 0 0 12px 0; font-size: 14px; font-weight: 600; line-height: 1.3;';
          card.appendChild(scenarioText);
          
          const buttonsDiv = document.createElement('div');
          buttonsDiv.style.cssText = 'display: flex; gap: 8px;';
          
          const healthyBtn = document.createElement('button');
          healthyBtn.textContent = '✓ Healthy';
          healthyBtn.style.cssText = 'flex: 1; padding: 10px; background: #4caf50; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: 600; font-size: 13px; transition: all 0.3s;';
          healthyBtn.dataset.answer = 'healthy';
          
          const unhealthyBtn = document.createElement('button');
          unhealthyBtn.textContent = '✗ Unhealthy';
          unhealthyBtn.style.cssText = 'flex: 1; padding: 10px; background: #ff6b6b; color: white; border: none; border-radius: 10px; cursor: pointer; font-weight: 600; font-size: 13px; transition: all 0.3s;';
          unhealthyBtn.dataset.answer = 'unhealthy';
          
          const answerQuestion = function(chosenAnswer) {
            const correctAnswer = scenario.type;
            const isCorrect = chosenAnswer === correctAnswer;
            
            // Disable both buttons
            healthyBtn.disabled = true;
            unhealthyBtn.disabled = true;
            healthyBtn.style.cursor = 'default';
            unhealthyBtn.style.cursor = 'default';
            
            // Show feedback
            if(isCorrect) {
              if(chosenAnswer === 'healthy') {
                healthyBtn.style.background = '#2e7d32';
                healthyBtn.textContent = '✓ Correct!';
              } else {
                unhealthyBtn.style.background = '#c62828';
                unhealthyBtn.textContent = '✓ Correct!';
              }
              card.style.borderColor = '#4caf50';
              card.style.background = '#d4f4dd';
            } else {
              // Show wrong answer
              if(chosenAnswer === 'healthy') {
                healthyBtn.style.background = '#ffa500';
                healthyBtn.textContent = '✗ Try again';
              } else {
                unhealthyBtn.style.background = '#ffa500';
                unhealthyBtn.textContent = '✗ Try again';
              }
              // Highlight correct answer
              if(correctAnswer === 'healthy') {
                unhealthyBtn.style.opacity = '0.5';
              } else {
                healthyBtn.style.opacity = '0.5';
              }
              card.style.borderColor = '#ffa500';
              card.style.background = '#fff3cd';
            }
            
            answeredCount++;
            
            // Show complete button when all answered
            if(answeredCount === scenarios.length) {
              completeBtn.style.display = 'inline-block';
            }
          };
          
          healthyBtn.addEventListener('click', () => answerQuestion('healthy'));
          unhealthyBtn.addEventListener('click', () => answerQuestion('unhealthy'));
          
          buttonsDiv.appendChild(healthyBtn);
          buttonsDiv.appendChild(unhealthyBtn);
          card.appendChild(buttonsDiv);
          
          friendshipScenarios.appendChild(card);
        });
        
        showScreen(friendshipActivityScreen);
      }

      function showFeelingActivity(scenariosData){
        if(!feelingScenario || !feelingOptions) return;
        
        const completeBtn = document.getElementById('completeFeelingActivity');
        
        // Parse scenarios - format: "scenario_text|emotion1,emotion2,emotion3"
        const scenarios = scenariosData.map(s => {
          const parts = s.split('|');
          return { 
            text: parts[0].trim(), 
            emotions: parts[1].trim().split(',').map(e => e.trim())
          };
        });
        
        completeBtn.style.display = 'none';
        
        let currentScenarioIndex = 0;
        let answeredCount = 0;
        
        function displayScenario(idx) {
          if(idx >= scenarios.length) return;
          
          const scenario = scenarios[idx];
          feelingScenario.textContent = scenario.text;
          feelingOptions.innerHTML = '';
          
          const emotions = [
            { emoji: '😊', label: 'Happy', color: '#FFD700' },
            { emoji: '😢', label: 'Sad', color: '#4169E1' },
            { emoji: '😠', label: 'Angry', color: '#DC143C' },
            { emoji: '😨', label: 'Scared', color: '#8B008B' },
            { emoji: '😌', label: 'Calm', color: '#90EE90' },
            { emoji: '😰', label: 'Worried', color: '#FF8C00' },
            { emoji: '🤩', label: 'Excited', color: '#FFB6C1' },
            { emoji: '😔', label: 'Confused', color: '#808080' }
          ];
          
          scenario.emotions.forEach(emotionLabel => {
            const emotionData = emotions.find(e => e.label.toLowerCase() === emotionLabel.toLowerCase());
            if(emotionData) {
              const btn = document.createElement('button');
              btn.textContent = emotionData.emoji + ' ' + emotionData.label;
              btn.style.cssText = `
                flex: 1 1 45%;
                padding: 12px;
                background: ${emotionData.color};
                color: white;
                border: none;
                border-radius: 10px;
                cursor: pointer;
                font-weight: 600;
                font-size: 13px;
                margin: 4px;
                transition: all 0.3s;
              `;
              
              btn.addEventListener('click', function() {
                // Mark scenario answered
                answeredCount++;
                btn.disabled = true;
                btn.style.opacity = '0.7';
                btn.style.cursor = 'default';
                
                // Move to next scenario after short delay
                if(answeredCount < scenarios.length) {
                  setTimeout(() => {
                    displayScenario(++currentScenarioIndex);
                  }, 500);
                } else {
                  // All scenarios answered
                  setTimeout(() => {
                    completeBtn.style.display = 'inline-block';
                  }, 300);
                }
              });
              
              feelingOptions.appendChild(btn);
            }
          });
        }
        
        displayScenario(0);
        showScreen(feelingActivityScreen);
      }

      function showCommunicationActivity(scenariosData, styles){
        if(!communicationScenario || !communicationOptions) return;
        
        const completeBtn = document.getElementById('completeCommunicationActivity');
        
        // Parse scenarios - format: "scenario_text:explanation"
        // styles parameter defines which communication styles to show
        const scenarios = scenariosData.map(s => {
          return { text: s.trim() };
        });
        
        completeBtn.style.display = 'none';
        
        let currentScenarioIndex = 0;
        let answeredCount = 0;
        
        function displayScenario(idx) {
          if(idx >= scenarios.length) return;
          
          const scenario = scenarios[idx];
          communicationScenario.textContent = scenario.text;
          communicationOptions.innerHTML = '';
          
          const styleOptions = [
            { emoji: '😶', label: 'Passive', color: '#4169E1', desc: 'Quiet, doesn\'t speak up' },
            { emoji: '😤', label: 'Aggressive', color: '#DC143C', desc: 'Loud, mean, demanding' },
            { emoji: '💪', label: 'Assertive', color: '#90EE90', desc: 'Honest, respectful, clear' }
          ];
          
          styleOptions.forEach(styleData => {
            const btn = document.createElement('button');
            btn.textContent = styleData.emoji + ' ' + styleData.label + '\n' + styleData.desc;
            btn.style.cssText = `
              flex: 1 1 100%;
              padding: 12px;
              background: ${styleData.color};
              color: white;
              border: none;
              border-radius: 10px;
              cursor: pointer;
              font-weight: 600;
              font-size: 13px;
              margin: 6px;
              white-space: normal;
              line-height: 1.2;
              transition: all 0.3s;
            `;
            
            btn.addEventListener('click', function() {
              // Mark scenario answered
              answeredCount++;
              // Disable all buttons
              communicationOptions.querySelectorAll('button').forEach(b => {
                b.disabled = true;
                b.style.opacity = '0.6';
                b.style.cursor = 'default';
              });
              
              // Move to next scenario after short delay
              if(answeredCount < scenarios.length) {
                setTimeout(() => {
                  displayScenario(++currentScenarioIndex);
                }, 500);
              } else {
                // All scenarios answered
                setTimeout(() => {
                  completeBtn.style.display = 'inline-block';
                }, 300);
              }
            });
            
            communicationOptions.appendChild(btn);
          });
        }
        
        displayScenario(0);
        showScreen(communicationActivityScreen);
      }

      function showIdentityActivity(title, prompt, activityType, data){
        if(!identityActivityTitle || !identityActivityPrompt || !identityActivityContent) return;
        
        identityActivityTitle.textContent = '🪪 ' + title;
        identityActivityPrompt.textContent = prompt;
        identityActivityContent.innerHTML = '';
        
        const completeBtn = document.getElementById('completeIdentityActivity');
        completeBtn.style.display = 'none';
        
        if(activityType === 'quiz'){
          // Big 5 Personality Quiz
          let answeredCount = 0;
          
          data.forEach((item, idx) => {
            const parts = item.split('|');
            const question = parts[0];
            const options = parts[1].split(',');
            
            const questionDiv = document.createElement('div');
            questionDiv.style.cssText = 'margin-bottom: 20px; background: #f9f9f9; padding: 12px; border-radius: 10px;';
            
            const questionText = document.createElement('p');
            questionText.textContent = question;
            questionText.style.cssText = 'color: #1fa7a7; font-weight: 600; margin-bottom: 10px; text-align: center;';
            questionDiv.appendChild(questionText);
            
            const optionsDiv = document.createElement('div');
            optionsDiv.style.cssText = 'display: flex; flex-wrap: wrap; gap: 6px; justify-content: center;';
            
            options.forEach((option, optIdx) => {
              const btn = document.createElement('button');
              btn.textContent = option.trim();
              btn.style.cssText = `
                padding: 8px 12px;
                background: #dff3f3;
                color: #1fa7a7;
                border: 2px solid #1fa7a7;
                border-radius: 8px;
                cursor: pointer;
                font-size: 12px;
                font-weight: 600;
                transition: all 0.3s;
              `;
              
              btn.addEventListener('click', function() {
                // Mark as selected
                optionsDiv.querySelectorAll('button').forEach(b => {
                  b.style.background = '#dff3f3';
                  b.style.border = '2px solid #1fa7a7';
                });
                this.style.background = '#1fa7a7';
                this.style.color = 'white';
                this.style.border = '2px solid #1fa7a7';
                
                answeredCount = idx + 1;
                if(answeredCount >= data.length) {
                  setTimeout(() => {
                    completeBtn.style.display = 'inline-block';
                  }, 300);
                }
              });
              
              optionsDiv.appendChild(btn);
            });
            
            questionDiv.appendChild(optionsDiv);
            identityActivityContent.appendChild(questionDiv);
          });
          
        } else if(activityType === 'checkboxes'){
          // Multiple selection checkboxes
          const checkboxDiv = document.createElement('div');
          checkboxDiv.style.cssText = 'display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-bottom: 16px;';
          
          data.forEach(option => {
            const chip = document.createElement('button');
            chip.textContent = option.trim();
            chip.style.cssText = `
              padding: 10px 14px;
              background: #dff3f3;
              color: #1fa7a7;
              border: 2px solid #1fa7a7;
              border-radius: 20px;
              cursor: pointer;
              font-size: 13px;
              font-weight: 600;
              transition: all 0.3s;
            `;
            chip.dataset.selected = 'false';
            
            chip.addEventListener('click', function() {
              if(this.dataset.selected === 'false') {
                this.style.background = '#1fa7a7';
                this.style.color = 'white';
                this.dataset.selected = 'true';
              } else {
                this.style.background = '#dff3f3';
                this.style.color = '#1fa7a7';
                this.dataset.selected = 'false';
              }
              
              // Show complete button after at least one selection
              const anySelected = Array.from(checkboxDiv.querySelectorAll('button')).some(b => b.dataset.selected === 'true');
              if(anySelected) {
                completeBtn.style.display = 'inline-block';
              }
            });
            
            checkboxDiv.appendChild(chip);
          });
          
          identityActivityContent.appendChild(checkboxDiv);
          
        } else if(activityType === 'ranking'){
          // Ranking activity
          const instructionP = document.createElement('p');
          instructionP.textContent = 'Drag to reorder from most to least important:';
          instructionP.style.cssText = 'color: #1fa7a7; font-weight: 600; margin-bottom: 12px; text-align: center; font-size: 13px;';
          identityActivityContent.appendChild(instructionP);
          
          const rankingList = document.createElement('div');
          rankingList.style.cssText = 'display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px;';
          
          data.forEach((item, idx) => {
            const rankItem = document.createElement('div');
            rankItem.textContent = (idx + 1) + '. ' + item.trim();
            rankItem.style.cssText = `
              padding: 12px;
              background: #dff3f3;
              color: #1fa7a7;
              border: 2px solid #1fa7a7;
              border-radius: 10px;
              cursor: move;
              font-weight: 600;
              text-align: center;
            `;
            rankingList.appendChild(rankItem);
          });
          
          identityActivityContent.appendChild(rankingList);
          completeBtn.style.display = 'inline-block';
          
        } else if(activityType === 'text'){
          // Text input fields
          data.forEach((question, idx) => {
            const questionDiv = document.createElement('div');
            questionDiv.style.cssText = 'margin-bottom: 16px;';
            
            const label = document.createElement('p');
            label.textContent = question.trim();
            label.style.cssText = 'color: #1fa7a7; font-weight: 600; margin-bottom: 6px; font-size: 13px;';
            questionDiv.appendChild(label);
            
            const textarea = document.createElement('textarea');
            textarea.placeholder = 'Type your answer here...';
            textarea.style.cssText = `
              width: 100%;
              padding: 10px;
              border: 2px solid #1fa7a7;
              border-radius: 8px;
              box-sizing: border-box;
              min-height: 60px;
              resize: vertical;
              font-size: 13px;
              font-family: Arial, sans-serif;
            `;
            
            textarea.addEventListener('input', function() {
              // Show complete button if at least one field has text
              const anyFilled = Array.from(identityActivityContent.querySelectorAll('textarea')).some(t => t.value.trim().length > 0);
              if(anyFilled) {
                completeBtn.style.display = 'inline-block';
              }
            });
            
            questionDiv.appendChild(textarea);
            identityActivityContent.appendChild(questionDiv);
          });
        }
        
        showScreen(identityActivityScreen);
      }

      function buildQuestWheel(svg){
        const questId = svg.dataset.quest || 'quest';
        const questTitle = svg.dataset.title || 'Quest';
        const state = loadQuestState(questId);
        const cx = 60;
        const cy = 60;
        const rOuter = 50;
        const rInner = 32;
        const total = 10;
        const gap = 3;
        for(let i = 0; i < total; i++){
          const start = i * (360 / total) - 90 + gap / 2;
          const end = start + (360 / total) - gap;
          const largeArc = end - start <= 180 ? 0 : 1;
          const polar = function(r, angle){
            const rad = (Math.PI / 180) * angle;
            return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
          };
          const p1 = polar(rOuter, start);
          const p2 = polar(rOuter, end);
          const p3 = polar(rInner, end);
          const p4 = polar(rInner, start);
          const d = [
            `M ${p1.x} ${p1.y}`,
            `A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${p2.x} ${p2.y}`,
            `L ${p3.x} ${p3.y}`,
            `A ${rInner} ${rInner} 0 ${largeArc} 0 ${p4.x} ${p4.y}`,
            'Z'
          ].join(' ');
          const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', d);
          path.setAttribute('data-index', i.toString());
          path.setAttribute('role', 'button');
          path.setAttribute('tabindex', '0');
          path.setAttribute('aria-label', `${questTitle} step ${i + 1}`);
          path.classList.add('quest-segment');
          if(state[i]) path.classList.add('completed');
          path.addEventListener('click', function(){
            showQuestDetail(questId, questTitle, i, path, state, svg);
          });
          path.addEventListener('keydown', function(e){
            if(e.key === 'Enter' || e.key === ' '){
              e.preventDefault();
              showQuestDetail(questId, questTitle, i, path, state, svg);
            }
          });
          svg.appendChild(path);
        }
        updateQuestFlashing(svg, state);
      }

      function showQuestDetail(questId, questTitle, index, path, state, svg){
        if(path.classList.contains('flashing') && !state[index]){
          state[index] = true;
          path.classList.add('completed');
          saveQuestState(questId, state);
          updateQuestFlashing(svg, state);
          awardCoins(50);
          if(state.every(Boolean)){
            const rewardKey = `quest_${questId}_circle_rewarded`;
            if(localStorage.getItem(rewardKey) !== 'true'){
              awardCoins(1000);
              localStorage.setItem(rewardKey, 'true');
            }
          }
        }
        
        // Route to specific activities based on quest type and index
        if(questId === 'emotions'){
          if(index === 0){
            showEmotionsMatching();
          } else if(index === 1){
            showEmotionActivity('happy', '😊 What Makes You Happy?', '👨‍👩‍👧‍👦 Family, 👫 Friends, 🐶 Pets, 🎮 Games, 📚 Books, 🎨 Art, 🏃 Sports, 🎵 Music');
          } else if(index === 2){
            showEmotionActivity('sad', '😢 What Makes You Sad?', '💔 Saying goodbye, 😞 Feeling left out, 😔 Not understanding something, 🏫 Missing someone, 😿 Seeing others hurt, 📉 Losing things, 🚫 Being told no');
          } else if(index === 3){
            showEmotionActivity('angry', '😠 What Makes You Angry?', '🚫 Being ignored, 😤 Things not going my way, 😡 Being teased, ⚠️ Unfairness, 🔊 Loud noises, 🗣️ Being interrupted, ⏱️ Not having enough time');
          } else if(index === 4){
            showEmotionActivity('scared', '😨 What Makes You Scared?', '🌙 The dark, 🎃 Scary movies, 🕷️ Spiders/bugs, 🗨️ Meeting new people, 📢 Loud sounds, 🏥 Doctors/needles, 😰 Being alone, 🎭 Trying new things');
          } else if(index === 5){
            showEmotionActivity('excited', '🤩 What Makes You Excited?', '🎁 Birthdays, 🎉 Parties, 🏖️ Vacations, 🎮 New games, 🍕 Favorite foods, 🏆 Winning, 👥 Seeing friends, 📺 Special events');
          } else if(index === 6){
            showEmotionActivity('worried', '😰 What Makes You Worried?', '📝 Tests, 🎤 Speaking in front of others, 😟 Making mistakes, ⏰ Being late, 😔 Disappointing others, 🤔 Not knowing what to do, 😓 Getting in trouble');
          } else if(index === 7){
            showEmotionActivity('calm', '😌 What Makes You Calm?', '🎵 Music, 📖 Reading, 🛀 Baths, 🌳 Nature, 🐾 Pets, 🧘 Deep breaths, 🎨 Drawing, 🌙 Quiet time');
          } else if(index === 8){
            showEmotionActivity('proud', '😌 What Makes You Proud?', '✅ Finishing tasks, 🎓 Learning new things, 🤝 Helping others, 💪 Working hard, 🎨 Creating something, 👍 Doing my best, 🌟 Being kind, 🏆 Achievements');
          } else if(index === 9){
            showEmotionActivity('surprised', '😮 What Makes You Surprised?', '🎁 Unexpected gifts, 🎉 Surprise parties, 😲 Plot twists, 🆕 New discoveries, 💡 Learning something cool, 🤯 Amazing facts, 🎊 Surprises from friends');
          }
        } else if(questId === 'social'){
          // Show intro on first click, then activities
          if(index === 0 && !state[index]){
            showScreen(socialDetectiveIntro);
          } else if(index === 0){
            showSocialActivity('� In Class', 'In class, which behaviors are expected?', '🤫 Be quiet:expected, 📣 Shout out:unexpected, 🙋 Raise hand:expected, 💬 Talk when you want:unexpected, 👂 Listen to teacher:expected, 🎮 Play games:unexpected, ✏️ Do your work:expected, 🏃 Run around:unexpected');
          } else if(index === 1){
            showSocialActivity('� Greeting Somebody', 'When greeting somebody, which behaviors are expected?', '😊 Smile and say hi:expected, 🙄 Ignore them:unexpected, 👋 Wave hello:expected, 🔄 Turn away:unexpected, 👀 Make eye contact:expected, 📱 Look at phone:unexpected, 💬 Be friendly:expected, 😒 Be rude:unexpected');
          } else if(index === 2){
            showSocialActivity('🍽️ During Lunch', 'During lunch, which behaviors are expected?', '🍴 Use utensils:expected, 👐 Eat with hands (messy):unexpected, 💬 Chat with friends:expected, 📣 Yell across room:unexpected, 🧹 Clean up after:expected, 🚶 Leave mess:unexpected, 🪑 Stay seated:expected, 🏃 Run with food:unexpected');
          } else if(index === 3){
            showSocialActivity('🎮 Playing Games', 'When playing games, which behaviors are expected?', '🤝 Take turns:expected, 🚫 Go whenever you want:unexpected, 😊 Be a good sport:expected, 😠 Get angry if you lose:unexpected, 👏 Congratulate others:expected, 😤 Complain a lot:unexpected, 🎯 Follow rules:expected, 🤷 Make up rules:unexpected');
          } else if(index === 4){
            showSocialActivity('🚶 In the Hallway', 'In the hallway, which behaviors are expected?', '🚶 Walk:expected, 🏃 Run:unexpected, 🤫 Use quiet voice:expected, 📣 Shout:unexpected, ➡️ Stay to the right:expected, ↔️ Zigzag everywhere:unexpected, 🤝 Be respectful:expected, 👊 Push others:unexpected');
          } else if(index === 5){
            showSocialActivity('👋 Meeting Someone', 'When meeting someone new, which behaviors are expected?', '😊 Smile and say hi:expected, 🙄 Ignore them:unexpected, 👀 Make eye contact:expected, 📱 Look at phone:unexpected, 🤝 Introduce yourself:expected, 🚶 Walk away:unexpected, 💬 Be friendly:expected, 😒 Be rude:unexpected');
          } else if(index === 6){
            showSocialActivity('🎬 At the Movies', 'At the movies, which behaviors are expected?', '🤫 Be silent:expected, 💬 Talk during film:unexpected, 📵 Turn off phone:expected, 📱 Text friends:unexpected, 🪑 Stay in seat:expected, 🏃 Walk around:unexpected, 🍿 Eat quietly:expected, 😋 Chew loudly:unexpected');
          } else if(index === 7){
            showSocialActivity('🏃 At Recess', 'At recess/playground, which behaviors are expected?', '🏃 Run and play:expected, 🧗 Climb unsafely:unexpected, 🤝 Include others:expected, 🚫 Leave kids out:unexpected, 🎯 Follow game rules:expected, 😤 Argue constantly:unexpected, 👂 Listen to adults:expected, 🙉 Ignore adults:unexpected');
          } else if(index === 8){
            showSocialActivity('💬 In Conversation', 'In a conversation, which behaviors are expected?', '👂 Listen when others talk:expected, 🗣️ Interrupt constantly:unexpected, 😊 Show interest:expected, 🙄 Look bored:unexpected, 🤝 Take turns talking:expected, 📢 Only talk about yourself:unexpected, 👀 Face the person:expected, 🔄 Turn away:unexpected');
          } else if(index === 9){
            showSocialActivity('🏠 Visiting a Friend', 'When visiting a friend\'s house, which behaviors are expected?', '🙏 Say please and thank you:expected, 🤐 Demand things:unexpected, 🧹 Clean up toys:expected, 🚶 Leave mess:unexpected, 🍪 Ask before taking food:expected, 🍕 Help yourself to food:unexpected, 🤝 Be respectful:expected, 😤 Be bossy:unexpected');
          }
        } else if(questId === 'friendship'){
          // Show intro on first click, then activities
          if(index === 0 && !state[index]){
            showScreen(friendshipDetectiveIntro);
          } else if(index === 0){
            showFriendshipActivity([
              '🎮 Dave snatches a toy from Freddie.:unhealthy',
              '🤝 Emma shares her lunch with Mia.:healthy',
              '😊 Jake invites Sam to play.:healthy',
              '😤 Lily tells Tom he can\'t play with them.:unhealthy',
              '💬 Alex listens when Sarah talks.:healthy'
            ]);
          } else if(index === 1){
            showFriendshipActivity([
              '😠 Ben makes fun of Chris\'s drawing.:unhealthy',
              '👏 Maya congratulates Leo on winning.:healthy',
              '🚫 Josh ignores Ryan when he asks to join.:unhealthy',
              '🤗 Sophie helps Amy with homework.:healthy',
              '😢 Max blames everything on Ethan.:unhealthy'
            ]);
          } else if(index === 2){
            showFriendshipActivity([
              '🤝 Zoe takes turns on the swing.:healthy',
              '😤 Oscar always wants to go first.:unhealthy',
              '💝 Chloe gives Lucy a compliment.:healthy',
              '🙄 Noah rolls his eyes at Jayden.:unhealthy',
              '🎁 Ava shares her crayons with Ella.:healthy'
            ]);
          } else if(index === 3){
            showFriendshipActivity([
              '🗣️ Liam interrupts Ruby all the time.:unhealthy',
              '👂 Ivy listens to Grace\'s ideas.:healthy',
              '😒 Mason tells Nora she\'s not good enough.:unhealthy',
              '🌟 Harper cheers for Oliver.:healthy',
              '😡 Aria pushes Violet during a game.:unhealthy'
            ]);
          } else if(index === 4){
            showFriendshipActivity([
              '🤝 Logan apologizes when he makes a mistake.:healthy',
              '😤 Jackson never says sorry.:unhealthy',
              '💬 Wyatt asks Henry how he\'s feeling.:healthy',
              '🙄 Scarlett makes fun of Penelope.:unhealthy',
              '🎯 Mila plays fair and follows the rules.:healthy'
            ]);
          } else if(index === 5){
            showFriendshipActivity([
              '😠 Carter bosses everyone around.:unhealthy',
              '🤝 Luna asks what others want to play.:healthy',
              '😢 Eli excludes Jack on purpose.:unhealthy',
              '😊 Bella includes everyone in the game.:healthy',
              '🚫 Hudson takes toys without asking.:unhealthy'
            ]);
          } else if(index === 6){
            showFriendshipActivity([
              '💬 Avery tells secrets about Nova.:unhealthy',
              '🤐 Ezra keeps Caleb\'s secret safe.:healthy',
              '😤 Stella demands her way all the time.:unhealthy',
              '🤝 Hazel asks before borrowing things.:healthy',
              '😡 Grayson hits Lincoln when he\'s upset.:unhealthy'
            ]);
          } else if(index === 7){
            showFriendshipActivity([
              '🤗 Evelyn comforts Aubrey when she\'s sad.:healthy',
              '😒 Asher laughs when Nolan trips.:unhealthy',
              '🎊 Maya celebrates Isla\'s birthday.:healthy',
              '🙄 Easton ignores Kinsley\'s feelings.:unhealthy',
              '👍 Eliana encourages Josiah to try again.:healthy'
            ]);
          } else if(index === 8){
            showFriendshipActivity([
              '😠 Mateo breaks Bennett\'s things on purpose.:unhealthy',
              '⚽ Natalie asks Willow to join the team.:healthy',
              '😤 Jaxon tells lies about Theodore.:unhealthy',
              '💝 Savannah helps Kennedy with a problem.:healthy',
              '🚫 Nora won\'t let anyone else have a turn.:unhealthy'
            ]);
          } else if(index === 9){
            showFriendshipActivity([
              '🤝 Levi treats everyone with respect.:healthy',
              '😒 Delilah calls people mean names.:unhealthy',
              '😊 Madelyn asks Wesley how his day was.:healthy',
              '😡 Elijah gets angry if things don\'t go his way.:unhealthy',
              '🌈 Aurora includes kids who are different.:healthy'
            ]);
          }
        } else if(questId === 'feeling'){
          // Show intro on first click, then activities
          if(index === 0 && !state[index]){
            showScreen(feelingDetectiveIntro);
          } else if(index === 0){
            showFeelingActivity([
              'You weren\'t invited to your friend\'s birthday party.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You worked really hard on a drawing and your friend said it wasn\'t good.|Happy,Sad,Angry,Scared,Calm,Worried',
              'Your friend is playing with someone else and won\'t let you join.|Happy,Sad,Angry,Scared,Calm,Worried'
            ]);
          } else if(index === 1){
            showFeelingActivity([
              'You scored the winning goal in your soccer game.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You finally learned how to do a cartwheel.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You got to pick where your family goes for dinner.|Happy,Sad,Angry,Scared,Calm,Worried'
            ]);
          } else if(index === 2){
            showFeelingActivity([
              'You have a big test at school tomorrow.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You heard a loud noise in the night.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You have to give a presentation in front of the class.|Happy,Sad,Angry,Scared,Calm,Worried'
            ]);
          } else if(index === 3){
            showFeelingActivity([
              'Your best friend has to move to another city.|Happy,Sad,Angry,Scared,Calm,Worried',
              'Your pet goldfish died.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You made a big mistake and got in trouble.|Happy,Sad,Angry,Scared,Calm,Worried'
            ]);
          } else if(index === 4){
            showFeelingActivity([
              'You\'re sitting in a quiet library reading your favorite book.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You\'re lying in your bed with no noise around you.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You\'re drawing pictures and listening to soft music.|Happy,Sad,Angry,Scared,Calm,Worried'
            ]);
          } else if(index === 5){
            showFeelingActivity([
              'Your older sibling took your toy without asking.|Happy,Sad,Angry,Scared,Calm,Worried',
              'Someone cut in front of you in line at lunch.|Happy,Sad,Angry,Scared,Calm,Worried',
              'Your friend broke a promise they made to you.|Happy,Sad,Angry,Scared,Calm,Worried'
            ]);
          } else if(index === 6){
            showFeelingActivity([
              'You\'re about to try something you\'ve never done before.|Happy,Sad,Angry,Scared,Calm,Worried',
              'Your favorite celebrity is in town and coming to your school.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You get to choose any activity to do this weekend.|Happy,Sad,Angry,Scared,Calm,Worried'
            ]);
          } else if(index === 7){
            showFeelingActivity([
              'You don\'t understand something the teacher explained in class.|Happy,Sad,Angry,Scared,Calm,Worried',
              'Your friend is acting angry but won\'t tell you why.|Happy,Sad,Angry,Scared,Calm,Worried',
              'Someone told you something that didn\'t make sense.|Happy,Sad,Angry,Scared,Calm,Worried'
            ]);
          } else if(index === 8){
            showFeelingActivity([
              'You helped a younger child learn something new.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You did your chores without being asked.|Happy,Sad,Angry,Scared,Calm,Worried',
              'You made a new friend on your first day at school.|Happy,Sad,Angry,Scared,Calm,Worried'
            ]);
          } else if(index === 9){
            showFeelingActivity([
              'You found out you\'re going on a surprise vacation tomorrow.|Happy,Sad,Angry,Scared,Calm,Worried',
              'Your friend did something unexpectedly kind for you.|Happy,Sad,Angry,Scared,Calm,Worried',
              'Something funny happened and everyone was laughing.|Happy,Sad,Angry,Scared,Calm,Worried'
            ]);
          }
        } else if(questId === 'communication'){
          // Show intro on first click, then activities
          if(index === 0 && !state[index]){
            showScreen(communicationDetectiveIntro);
          } else if(index === 0){
            showCommunicationActivity([
              'You want to tell your friend you don\'t like it when they interrupt you.'
            ]);
          } else if(index === 1){
            showCommunicationActivity([
              'Your friend borrowed something and never gave it back. How would they respond?',
              'What happens if someone responds AGGRESSIVELY like: "I don\'t care, it\'s mine now!"'
            ]);
          } else if(index === 2){
            showCommunicationActivity([
              'Someone keeps taking your supplies at school. How should they respond?',
              'The ASSERTIVE way: "I understand you need supplies. Please ask me first."'
            ]);
          } else if(index === 3){
            showCommunicationActivity([
              'A friend keeps telling jokes that aren\'t funny. How would each style handle it?'
            ]);
          } else if(index === 4){
            showCommunicationActivity([
              'Someone cut in front of you in line. What\'s each response?'
            ]);
          } else if(index === 5){
            showCommunicationActivity([
              'Your sibling won\'t let you use the remote. How should you respond?'
            ]);
          } else if(index === 6){
            showCommunicationActivity([
              'A friend wants to play a game you don\'t like. What do you say?'
            ]);
          } else if(index === 7){
            showCommunicationActivity([
              'Someone did something kind for you. How do you thank them?'
            ]);
          } else if(index === 8){
            showCommunicationActivity([
              'Your friend seems sad. How do you ask if they\'re okay?'
            ]);
          } else if(index === 9){
            showCommunicationActivity([
              'Someone is being mean. How should you respond?'
            ]);
          }
        } else if(questId === 'identity'){
          // Show intro on first click, then activities
          if(index === 0 && !state[index]){
            showScreen(identityDetectiveIntro);
          } else if(index === 0){
            showIdentityActivity('Big 5 Personality', 'Let\'s explore the Big 5 personality traits! For each trait, think about where you are on the scale.', 'quiz', [
              'Openness (curious & creative vs. routine & practical)|Very Creative,Creative,In Between,Practical,Very Practical',
              'Conscientiousness (organized & responsible vs. spontaneous & flexible)|Very Organized,Organized,In Between,Flexible,Very Flexible',
              'Extraversion (outgoing & energetic vs. quiet & reserved)|Very Outgoing,Outgoing,In Between,Reserved,Very Reserved',
              'Agreeableness (friendly & compassionate vs. independent & skeptical)|Very Friendly,Friendly,In Between,Independent,Very Independent',
              'Emotional Stability (calm & confident vs. sensitive & nervous)|Very Calm,Calm,In Between,Sensitive,Very Sensitive'
            ]);
          } else if(index === 1){
            showIdentityActivity('Group Identity', 'What groups are you part of? We all belong to different groups that help shape who we are!', 'checkboxes', [
              '🏫 School/Class', '⚽ Sports Teams', '🎨 Art/Music Groups', '📚 Clubs', '👨‍👩‍👧 Family', '🙏 Religious/Cultural Groups', '🎮 Gaming Communities', '🏘️ Neighborhood', '👥 Friend Groups', '🌟 Other Groups'
            ]);
          } else if(index === 2){
            showIdentityActivity('Self-Concept', 'How do you see yourself? Choose words that describe you!', 'checkboxes', [
              '😊 Happy', '🧠 Smart', '💪 Strong', '😂 Funny', '🎨 Creative', '😌 Calm', '🤝 Friendly', '💖 Kind', '🎯 Focused', '🌟 Unique', '🏃 Active', '📚 Curious', '😎 Cool', '🤗 Caring', '🎭 Expressive', '✨ Special'
            ]);
          } else if(index === 3){
            showIdentityActivity('Personal Values', 'What\'s most important to you? Values guide our choices and actions!', 'ranking', [
              '🤝 Friendship', '👨‍👩‍👧 Family', '📚 Learning', '🏆 Success', '🎨 Creativity', '😊 Happiness', '💖 Kindness', '🎯 Honesty', '💪 Courage', '🌟 Achievement'
            ]);
          } else if(index === 4){
            showIdentityActivity('Role Identity', 'What are your different roles? We all play many roles in life!', 'checkboxes', [
              '👨‍👩‍👧 Son/Daughter', '👫 Brother/Sister', '🎓 Student', '🤝 Friend', '⚽ Team Member', '🎨 Artist', '📚 Reader', '🎮 Gamer', '🐕 Pet Owner', '🌟 Helper', '🎭 Performer', '👥 Leader'
            ]);
          } else if(index === 5){
            showIdentityActivity('Cultural Identity', 'What makes up your cultural identity? Culture shapes who we are!', 'text', [
              'What language(s) do you speak?',
              'What traditions or celebrations are important to you?',
              'What foods are special in your family?',
              'What stories or values come from your culture?'
            ]);
          } else if(index === 6){
            showIdentityActivity('Interests & Hobbies', 'What do you love to do? Your interests are part of your identity!', 'checkboxes', [
              '⚽ Sports', '🎨 Art', '🎵 Music', '📚 Reading', '🎮 Gaming', '🏃 Exercise', '🔬 Science', '💻 Technology', '🌳 Nature', '🐕 Animals', '🎭 Acting', '📝 Writing', '🏗️ Building', '🎤 Singing', '🍳 Cooking', '📸 Photography'
            ]);
          } else if(index === 7){
            showIdentityActivity('Strengths & Weaknesses', 'Everyone has strengths and things they\'re working on. What are yours?', 'text', [
              'What are you really good at?',
              'What do people compliment you on?',
              'What would you like to get better at?',
              'What challenges do you face?'
            ]);
          } else if(index === 8){
            showIdentityActivity('Future Self', 'Who do you want to become? Think about your future self!', 'text', [
              'What do you want to be when you grow up?',
              'What kind of person do you want to be?',
              'What skills do you want to learn?',
              'What dreams do you have?'
            ]);
          } else if(index === 9){
            showIdentityActivity('Identity Reflection', 'Let\'s reflect on everything we\'ve learned about you!', 'text', [
              'What\'s the most important thing about your identity?',
              'What makes you unique and special?',
              'What are you most proud of about yourself?',
              'How do you think others see you?'
            ]);
          }
        } else {
          // Default behavior
          if(questDetailTitle) questDetailTitle.textContent = `${questTitle} - Step ${index + 1}`;
          if(questDetailText) questDetailText.textContent = `Quest activity ${index + 1}.`;
          showScreen(questDetailScreen);
        }
      }

      function setMindfulnessActivity(activityType){
        let activity;
        if(activityType){
          // Find activity matching the provided type
          activity = mindfulnessActivities.find(a => a.type === activityType);
          if(!activity) activity = mindfulnessActivities[0]; // fallback
        } else {
          // Use the normal cycling behavior
          activity = mindfulnessActivities[mindfulnessIndex % mindfulnessActivities.length];
          mindfulnessIndex = (mindfulnessIndex + 1) % mindfulnessActivities.length;
          localStorage.setItem('mindfulnessIndex', mindfulnessIndex);
        }
        if(mindfulnessIntro) mindfulnessIntro.textContent = activity.text;
        if(mindfulnessInputField) mindfulnessInputField.value = '';

        if(activity.type === '5-4-3-2-1'){
          mindfulnessScreen.style.display = 'none';
          showScreen(grounding54321Screen);
        } else if(activity.type === 'yellow'){
          mindfulnessScreen.style.display = 'none';
          showScreen(yellowThingsScreen);
        } else if(activity.type === 'rainbow'){
          mindfulnessScreen.style.display = 'none';
          showScreen(rainbowActivityScreen);
        } else if(activity.type === 'hotChocolate'){
          mindfulnessScreen.style.display = 'none';
          showScreen(hotChocolateScreen);
          startHotChocolateBreathing();
        } else if(activity.type === 'prompt'){
          if(breathingCircle) breathingCircle.style.display = 'none';
          if(breathingSquare) breathingSquare.style.display = 'none';
          if(breathingText){ breathingText.style.display = 'none'; breathingText.classList.remove('flash'); }
          if(mindfulnessInput) mindfulnessInput.style.display = 'block';
          stopBreathingCycle();
          stopSquareCycle();
        } else if(activity.type === 'square'){
          if(breathingCircle) breathingCircle.style.display = 'none';
          if(breathingSquare) breathingSquare.style.display = 'block';
          if(breathingText){ breathingText.style.display = 'block'; breathingText.textContent = 'Follow the square'; breathingText.classList.remove('flash'); }
          if(mindfulnessInput) mindfulnessInput.style.display = 'none';
          stopBreathingCycle();
          startSquareCycle();
        } else {
          if(breathingCircle) breathingCircle.style.display = 'block';
          if(breathingSquare) breathingSquare.style.display = 'none';
          if(breathingText){ breathingText.style.display = 'block'; breathingText.textContent = 'Breathe in'; }
          if(mindfulnessInput) mindfulnessInput.style.display = 'none';
          startBreathingCycle();
        }
      }

      // complete yellow things
      completeYellow && (completeYellow.onclick = function(){
        yellowThingsScreen.style.display = 'none';
        document.getElementById('yellow1').value = '';
        document.getElementById('yellow2').value = '';
        document.getElementById('yellow3').value = '';
        document.getElementById('yellow4').value = '';
        document.getElementById('yellow5').value = '';
        showCelebration(function(){
          homeScreen.style.display='block';
          advanceStar();
        });
      });

      // complete rainbow
      completeRainbow && (completeRainbow.onclick = function(){
        rainbowActivityScreen.style.display = 'none';
        document.getElementById('rainbow1').value = '';
        document.getElementById('rainbow2').value = '';
        document.getElementById('rainbow3').value = '';
        document.getElementById('rainbow4').value = '';
        document.getElementById('rainbow5').value = '';
        document.getElementById('rainbow6').value = '';
        document.getElementById('rainbow7').value = '';
        showCelebration(function(){
          homeScreen.style.display='block';
          advanceStar();
        });
      });

      // complete grounding exercise
      completeGrounding && (completeGrounding.onclick = function(){
        if(fromRedActivities){
          fromRedActivities = false;
          grounding54321Screen.style.display = 'none';
          document.getElementById('grounding5').value = '';
          document.getElementById('grounding4').value = '';
          document.getElementById('grounding3').value = '';
          document.getElementById('grounding2').value = '';
          document.getElementById('grounding1').value = '';
          showModal(redPromptModal);
        } else {
          grounding54321Screen.style.display = 'none';
          document.getElementById('grounding5').value = '';
          document.getElementById('grounding4').value = '';
          document.getElementById('grounding3').value = '';
          document.getElementById('grounding2').value = '';
          document.getElementById('grounding1').value = '';
          showCelebration(function(){
            homeScreen.style.display='block';
            advanceStar();
          });
        }
      });

      submitGratitude && (submitGratitude.onclick = function(){
        gratitudeScreen.style.display = 'none';
        document.getElementById('gratitude1').value='';
        document.getElementById('gratitude2').value='';
        document.getElementById('gratitude3').value='';
        showCelebration(function(){
          homeScreen.style.display='block';
          advanceStar();
        });
      });

      submitAmazing && (submitAmazing.onclick = function(){
        amazingMeScreen.style.display='none';
        document.getElementById('amazing1').value='';
        document.getElementById('amazing2').value='';
        document.getElementById('amazing3').value='';
        showCelebration(function(){
          homeScreen.style.display='block';
          advanceStar();
        });
      });

      function setMovingActivity(){
        const text = movingActivities[movingIndex % movingActivities.length];
        movingIndex = (movingIndex + 1) % movingActivities.length;
        localStorage.setItem('movingIndex', movingIndex);
        if(movingPrompt) movingPrompt.textContent = text;
      }

      // timer
      startTimer && (startTimer.onclick = function(){
        startTimer.style.display='none';
        let timeLeft=60;
        const timerDisplay=document.getElementById('timer');
        const iv=setInterval(function(){
          timeLeft--;
          timerDisplay.textContent=timeLeft;
          
          // Beep when timer is almost up (10 seconds left)
          if(timeLeft === 10 && soundEnabled){
            playBeep(400, 200);
          }
          
          // Beep faster when time is up
          if(timeLeft <= 3 && timeLeft > 0 && soundEnabled){
            playBeep(600, 150);
          }
          
          if(timeLeft<=0){
            clearInterval(iv);
            if(soundEnabled){
              playBeep(800, 100);
              setTimeout(function(){ playBeep(800, 100); }, 150);
              setTimeout(function(){ playBeep(800, 100); }, 300);
            }
            getMovingScreen.style.display='none';
            showCelebration(function(){
              homeScreen.style.display='block';
              timerDisplay.textContent='60';
              startTimer.style.display='inline-block';
              advanceStar();
            });
          }
        },1000);
      });

      loadStarsFromStorage();
      setActiveStarIndexFromDom();
      
      // Load sound setting
      const savedSound = localStorage.getItem('soundEnabled');
      if(savedSound !== null){
        soundEnabled = savedSound === 'true';
        if(soundToggle) soundToggle.checked = soundEnabled;
      }

      // TEXT INPUT VALIDATION - Require 3+ characters before button can be clicked
      function validateMinLength(inputIds, buttonId, minLength = 3) {
        const button = document.getElementById(buttonId);
        if (!button) return;
        
        // Disable button initially
        button.disabled = true;
        button.style.opacity = '0.5';
        button.style.cursor = 'not-allowed';
        
        const inputs = inputIds.map(id => document.getElementById(id)).filter(el => el);
        if (inputs.length === 0) return;
        
        function checkValidation() {
          const allValid = inputs.every(input => {
            const value = input.value ? input.value.trim() : '';
            return value.length >= minLength;
          });
          
          button.disabled = !allValid;
          button.style.opacity = allValid ? '1' : '0.5';
          button.style.cursor = allValid ? 'pointer' : 'not-allowed';
        }
        
        inputs.forEach(input => {
          input.addEventListener('input', checkValidation);
          input.addEventListener('change', checkValidation);
        });
      }

      // Set up validation for all text input fields
      validateMinLength(['reasonText'], 'submitReason');
      validateMinLength(['zenzyNameInput'], 'adoptZenzyBtn', 2);
      validateMinLength(['grounding5', 'grounding4', 'grounding3', 'grounding2', 'grounding1'], 'completeGrounding');
      validateMinLength(['yellow1', 'yellow2', 'yellow3', 'yellow4', 'yellow5'], 'completeYellow');
      validateMinLength(['rainbow1', 'rainbow2', 'rainbow3', 'rainbow4', 'rainbow5', 'rainbow6', 'rainbow7'], 'completeRainbow');
      validateMinLength(['gratitude1', 'gratitude2', 'gratitude3'], 'submitGratitude');
      validateMinLength(['amazing1', 'amazing2', 'amazing3'], 'submitAmazing');
      validateMinLength(['problemText'], 'shareProblemBtn');
      validateMinLength(['worryText'], 'worrySubmit');
      validateMinLength(['balancedThoughtText'], 'balancedThoughtSubmit');

      // Show speech bubble when typing in reason text box
      const reasonText = document.getElementById('reasonText');
      const reasonSpeechBubble = document.getElementById('reasonSpeechBubble');
      if (reasonText && reasonSpeechBubble) {
        reasonText.addEventListener('input', function() {
          if (reasonText.value.trim().length > 0) {
            reasonSpeechBubble.style.display = 'block';
          } else {
            reasonSpeechBubble.style.display = 'none';
          }
        });
      }
      
      // Settings handlers
      if(settingsBtn){
        settingsBtn.onclick = function(){
          showModal(settingsModal);
        };
      }
      
      if(closeSettingsBtn){
        closeSettingsBtn.onclick = function(){
          hideModal(settingsModal);
        };
      }
      
      if(soundToggle){
        soundToggle.onchange = function(){
          soundEnabled = soundToggle.checked;
          localStorage.setItem('soundEnabled', soundEnabled);
        };
      }
      
      if(resetAppBtn){
        resetAppBtn.onclick = function(){
          if(confirm('Are you sure you want to reset the app? This will delete all your progress, stars, and Zen Points.')){
            localStorage.clear();
            location.reload();
          }
        };
      }
      
      if(privacyPolicyBtn){
        privacyPolicyBtn.onclick = function(){
          hideModal(settingsModal);
          showScreen(privacyPolicyScreen);
        };
      }
      
      if(backFromPrivacy){
        backFromPrivacy.onclick = function(){
          showScreen(homeScreen);
        };
      }

      // INFINITE SCROLL FOR DAYS - Generate more days when scrolling
      let nextDayNumber = 6;
      const daysContainer = document.getElementById('daysContainer');
      
      function generateDaySection(dayNum) {
        const daySection = document.createElement('div');
        daySection.className = 'day-section';
        daySection.innerHTML = `
          <div class="day-title">Day ${dayNum}</div>
          <div class="stars">
            <svg class="daily-star" viewBox="0 0 100 100">
              <!-- Star segments will be generated by JS -->
            </svg>
          </div>
          <div class="coins-row" aria-hidden="true">
            <span class="coin">🪙</span>
            <span>100 ZP</span>
          </div>
        `;
        return daySection;
      }
      
      function generateTreasureWrap() {
        const treasureWrap = document.createElement('div');
        treasureWrap.className = 'treasure-wrap day-treasure';
        treasureWrap.setAttribute('aria-hidden', 'false');
        treasureWrap.innerHTML = `
          <img src="Images/Treasure chest.png" alt="Treasure Chest" class="treasure-chest pulse" />
          <div class="sparkles"></div>
          <div class="diamond-points">1000 ZP</div>
        `;
        return treasureWrap;
      }
      
      function generateMoreDays() {
        // Generate 5 more days when scrolling
        for (let i = 0; i < 5; i++) {
          const newDay = generateDaySection(nextDayNumber);
          daysContainer.appendChild(newDay);
          
          // Build star for the new day
          const svg = newDay.querySelector('.daily-star');
          if (svg) {
            buildDailyStar(svg, nextDayNumber - 1);
          }
          
          // Add treasure after every 5 days
          if (nextDayNumber % 5 === 0) {
            const treasure = generateTreasureWrap();
            daysContainer.appendChild(treasure);
          }
          
          nextDayNumber++;
        }
      }
      
      // Listen for scroll to generate more days
      let scrollListener = null;
      function setupScrollListener() {
        scrollListener = function() {
          // Check if we've scrolled close to the bottom
          if (homeScreen && daysContainer) {
            const scrollTop = homeScreen.scrollTop;
            const containerHeight = homeScreen.clientHeight;
            const contentHeight = daysContainer.scrollHeight;
            
            // If we're within 600px of the bottom, generate more days
            if (scrollTop + containerHeight > contentHeight - 600) {
              generateMoreDays();
            }
          }
        };
        homeScreen.addEventListener('scroll', scrollListener);
      }
      
      // Initialize Zenzy egg page or home screen
      let zenzyStage = localStorage.getItem('zenzyStage');
      const legacyHatched = localStorage.getItem('zenzyEggHatched');
      if (!zenzyStage && legacyHatched) {
        zenzyStage = 'adopted';
        localStorage.setItem('zenzyStage', 'adopted');
      }
      if (!zenzyStage) {
        zenzyStage = 'egg';
        localStorage.setItem('zenzyStage', 'egg');
      }
      if (zenzyStage === 'hatched') {
        zenzyStage = 'adopted';
        localStorage.setItem('zenzyStage', 'adopted');
      }

      function setZenzyStage(stage) {
        zenzyStage = stage;
        localStorage.setItem('zenzyStage', stage);
      }

      function isZenzyHomeUnlocked() {
        return localStorage.getItem('zenzyHomeUnlocked') === 'true';
      }

      function setZenzyBackgroundImage(src) {
        if (zenzyBackground) {
          zenzyBackground.src = src;
        }
        localStorage.setItem('zenzyBackgroundImage', src);
      }

      function showHomeScreen() {
        showScreen(homeScreen);
        setupScrollListener();
      }

      function updateZenzyNameDisplays() {
        const nameValue = localStorage.getItem('zenzyName') || '';
        if (homeZenzyName) {
          homeZenzyName.textContent = nameValue ? `Zenzy: ${nameValue}` : '';
        }
        if (petZenzyName) {
          petZenzyName.textContent = nameValue ? `Zenzy: ${nameValue}` : '';
        }
      }

      function updateHomeZenzyVisibility() {
        const isAdopted = zenzyStage === 'adopted';
        if (homeZenzyContainer) {
          homeZenzyContainer.style.display = isAdopted ? 'flex' : 'none';
        }
        if (homeZenzyName) {
          homeZenzyName.style.display = isAdopted ? 'block' : 'none';
        }
      }

      const zenzyEmotions = [
        {
          id: 'normal',
          img: 'Images/Zenzy baby/Normal Zenzy.png',
          lines: ['I feel calm today.', 'I feel okay right now.', 'I feel steady and safe.']
        },
        {
          id: 'angry',
          img: 'Images/Zenzy baby/Angry Zenzy.png',
          lines: ['I feel angry right now.', 'I feel frustrated.', 'I need a calm moment.']
        },
        {
          id: 'sad',
          img: 'Images/Zenzy baby/Sad zenzy.png',
          lines: ['I feel sad today.', 'I feel a bit down.', 'I need a hug.']
        },
        {
          id: 'tired',
          img: 'Images/Zenzy baby/Tired zenzy.png',
          lines: ['I feel tired.', 'I need some rest.', 'My energy is low today.']
        }
      ];

      const evolveImages = [
        'Images/Brown Evolve.png',
        'Images/Green evolve.png',
        'Images/Yellow evolve.png',
        'Images/Raindbow evolve.png',
        'Images/Red evolve.png'
      ];

      const eggHuntBackgrounds = [
        'Images/Backgrounds/Junkyard.png',
        'Images/Backgrounds/Forest Background.png',
        'Images/Backgrounds/Park background.png',
        'Images/Backgrounds/Bedroom.png'
      ];

      let zenzyEmotionIndex = 0;

      function getEvolvedSet() {
        const raw = localStorage.getItem('zenzyEvolvedSet');
        if (!raw) return null;
        try {
          const data = JSON.parse(raw);
          return data && typeof data === 'object' ? data : null;
        } catch (e) {
          return null;
        }
      }

      function getEmotionImage(emotion) {
        const evolvedSet = getEvolvedSet();
        if (evolvedSet && evolvedSet[emotion.id]) {
          return evolvedSet[emotion.id];
        }
        return emotion.img;
      }

      function setShopMessage(message, isError) {
        if (!shopMsg) return;
        shopMsg.textContent = message || '';
        shopMsg.style.color = isError ? '#ff6b6b' : '#1fa7a7';
      }

      function showInsufficientZpModal() {
        showModal(insufficientZpModal);
      }

      function renderZenzyToys() {
        if (!zenzyToys) return;
        let toys = [];
        try { toys = JSON.parse(localStorage.getItem('zenzyToys') || '[]'); } catch (err) { toys = []; }
        const toyIcons = {
          ball: { emoji: '⚽', className: 'ball', img: null },
          teddy: { emoji: '🧸', className: 'teddy', img: null },
          blocks: { emoji: '🧱', className: 'blocks', img: null },
          bed: { emoji: '🛏️', className: 'bed', img: 'Images/Furniture/Camo bed.png' },
          'princess-bed': { emoji: '👑', className: 'princess-bed', img: 'Images/Furniture/Princess Bed.png' },
          'yellow-bed': { emoji: '💛', className: 'yellow-bed', img: 'Images/Furniture/Yellow Bed.png' },
          computer: { emoji: '💻', className: 'computer', img: 'Images/Toys/PC.png' },
          pc: { emoji: '💻', className: 'pc', img: 'Images/Toys/PC.png' },
          books: { emoji: '📚', className: 'books', img: 'Images/Toys/books.png' },
          'art-supplies': { emoji: '🎨', className: 'art-supplies', img: 'Images/Toys/Art supplies.png' }
        };
        
        // Get saved positions
        let positions = {};
        try { positions = JSON.parse(localStorage.getItem('zenzyToyPositions') || '{}'); } catch (err) { positions = {}; }
        
        zenzyToys.innerHTML = '';
        toys.forEach(function(toy, index) {
          const data = toyIcons[toy];
          if (!data) return;
          const span = document.createElement('span');
          span.className = `zenzy-toy ${data.className}`;
          
          // Use image if available, otherwise use emoji
          if (data.img) {
            const img = document.createElement('img');
            img.src = data.img;
            img.alt = toy;
            img.style.width = '100%';
            img.style.height = 'auto';
            img.style.pointerEvents = 'none';
            span.appendChild(img);
          } else {
            span.textContent = data.emoji;
          }
          
          span.setAttribute('draggable', 'true');
          span.dataset.toy = toy;
          
          // Apply saved position
          if(positions[toy]){
            span.style.position = 'absolute';
            span.style.left = positions[toy].left;
            span.style.bottom = positions[toy].bottom;
          }
          
          // Drag start
          span.addEventListener('dragstart', function(e){
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', toy);
            span.classList.add('dragging');
          });
          
          // Drag end
          span.addEventListener('dragend', function(e){
            span.classList.remove('dragging');
          });
          
          // Double-click to delete with confirmation
          span.addEventListener('dblclick', function(e){
            e.preventDefault();
            const confirmDelete = confirm(`Delete ${toy}? This cannot be undone.`);
            if(confirmDelete){
              // Remove from toys array
              const toyIndex = toys.indexOf(toy);
              if(toyIndex > -1){
                toys.splice(toyIndex, 1);
                localStorage.setItem('zenzyToys', JSON.stringify(toys));
              }
              // Remove position
              delete positions[toy];
              localStorage.setItem('zenzyToyPositions', JSON.stringify(positions));
              // Re-render
              renderZenzyToys();
              setShopMessage('Item deleted!');
            }
          });
          
          zenzyToys.appendChild(span);
        });
        
        // Setup drop zone
        if(zenzyStageEl){
          zenzyStageEl.addEventListener('dragover', function(e){
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
          });
          
          zenzyStageEl.addEventListener('drop', function(e){
            e.preventDefault();
            const toy = e.dataTransfer.getData('text/plain');
            const rect = zenzyStageEl.getBoundingClientRect();
            let x = e.clientX - rect.left;
            let y = rect.bottom - e.clientY;
            
            // Restrict to carpet area (bottom 40% = 136px of 340px)
            const carpetHeight = 136; // 40% of 340px stage height
            y = Math.min(y, carpetHeight);
            
            // Restrict x to carpet area only (avoid 20px walls on each side)
            const wallWidth = 20;
            x = Math.max(wallWidth, Math.min(x, rect.width - wallWidth));
            
            if (toy === 'zenzy-egg') {
              const eggEl = document.getElementById('zenzyEggGift');
              if (eggEl) {
                eggEl.style.left = x + 'px';
                eggEl.style.bottom = y + 'px';
              }
              localStorage.setItem('zenzyEggPosition', JSON.stringify({ left: x + 'px', bottom: y + 'px' }));
              return;
            }
            
            // Save position
            positions[toy] = { left: x + 'px', bottom: y + 'px' };
            localStorage.setItem('zenzyToyPositions', JSON.stringify(positions));
            renderZenzyToys();
          });
        }
      }

      function enableZenzyAvatarDrag() {
        if (!zenzyAvatar || !zenzyStageEl) return;
        
        // Get saved avatar position
        let avatarPosition = {};
        try { avatarPosition = JSON.parse(localStorage.getItem('zenzyAvatarPosition') || '{}'); } catch (err) { avatarPosition = {}; }
        
        // Apply saved position
        if(avatarPosition.left && avatarPosition.bottom){
          zenzyAvatar.style.position = 'absolute';
          zenzyAvatar.style.left = avatarPosition.left;
          zenzyAvatar.style.bottom = avatarPosition.bottom;
          zenzyAvatar.style.transform = 'none';
        }
        
        // Make avatar draggable
        zenzyAvatar.setAttribute('draggable', 'true');
        
        // Drag start
        zenzyAvatar.addEventListener('dragstart', function(e){
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', 'zenzy-avatar');
          zenzyAvatar.style.opacity = '0.7';
        }, { once: false });
        
        // Drag end
        zenzyAvatar.addEventListener('dragend', function(e){
          zenzyAvatar.style.opacity = '1';
        }, { once: false });
        
        // Drop on stage
        zenzyStageEl.addEventListener('dragover', function(e){
          e.preventDefault();
          e.dataTransfer.dropEffect = 'move';
        });
        
        zenzyStageEl.addEventListener('drop', function(e){
          const draggedItem = e.dataTransfer.getData('text/plain');
          if(draggedItem === 'zenzy-avatar'){
            e.preventDefault();
            const rect = zenzyStageEl.getBoundingClientRect();
            let x = e.clientX - rect.left;
            let y = rect.bottom - e.clientY;
            
            // Restrict zenzy to carpet area (bottom 40% = 136px of 340px stage height)
            const carpetHeight = 136;
            y = Math.min(y, carpetHeight);
            
            // Restrict x to carpet area only (avoid 20px walls on each side)
            const wallWidth = 20;
            x = Math.max(wallWidth, Math.min(x, rect.width - wallWidth));
            
            // Save position
            avatarPosition = { left: x + 'px', bottom: y + 'px' };
            localStorage.setItem('zenzyAvatarPosition', JSON.stringify(avatarPosition));
            
            zenzyAvatar.style.position = 'absolute';
            zenzyAvatar.style.left = x + 'px';
            zenzyAvatar.style.bottom = y + 'px';
            zenzyAvatar.style.transform = 'none';
          }
        });
      }

      function enableZenzyEggDrag(eggEl) {
        if (!eggEl || !zenzyStageEl) return;
        
        // Apply saved position
        let eggPosition = {};
        try { eggPosition = JSON.parse(localStorage.getItem('zenzyEggPosition') || '{}'); } catch (err) { eggPosition = {}; }
        if (eggPosition.left && eggPosition.bottom) {
          eggEl.style.left = eggPosition.left;
          eggEl.style.bottom = eggPosition.bottom;
        }
        
        eggEl.setAttribute('draggable', 'true');
        eggEl.addEventListener('dragstart', function(e){
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', 'zenzy-egg');
          eggEl.style.opacity = '0.7';
        }, { once: false });
        
        eggEl.addEventListener('dragend', function(){
          eggEl.style.opacity = '1';
        }, { once: false });
      }

      // Health stats management
      function initializeHealthStats() {
        const stats = {
          hunger: 100,
          thirst: 100,
          tired: 100,
          social: 100,
          activity: 100,
          stimulation: 100,
          emotional: 50 // Starts at neutral
        };
        
        try {
          const saved = JSON.parse(localStorage.getItem('zenzyHealthStats') || '{}');
          return { ...stats, ...saved };
        } catch (e) {
          return stats;
        }
      }

      function getHealthStats() {
        try {
          return JSON.parse(localStorage.getItem('zenzyHealthStats') || '{}') || initializeHealthStats();
        } catch (e) {
          return initializeHealthStats();
        }
      }

      function saveHealthStats(stats) {
        localStorage.setItem('zenzyHealthStats', JSON.stringify(stats));
      }

      function updateHealthStat(statName, delta, setDirect = false) {
        const stats = getHealthStats();
        if (setDirect) {
          // Set to specific value
          stats[statName] = Math.max(0, Math.min(100, delta));
        } else {
          // Add delta to current value
          stats[statName] = Math.max(0, Math.min(100, stats[statName] + delta));
        }
        saveHealthStats(stats);
        updateHealthBars();
      }

      function updateHealthBars() {
        const stats = getHealthStats();
        
        // Update individual bars
        if (hungerBar) hungerBar.style.width = stats.hunger + '%';
        if (hungerPercent) hungerPercent.textContent = Math.round(stats.hunger) + '%';
        
        if (thirstBar) thirstBar.style.width = stats.thirst + '%';
        if (thirstPercent) thirstPercent.textContent = Math.round(stats.thirst) + '%';
        
        if (tiredBar) tiredBar.style.width = stats.tired + '%';
        if (tiredPercent) tiredPercent.textContent = Math.round(stats.tired) + '%';
        
        if (socialBar) socialBar.style.width = stats.social + '%';
        if (socialPercent) socialPercent.textContent = Math.round(stats.social) + '%';
        
        if (activityBar) activityBar.style.width = stats.activity + '%';
        if (activityPercent) activityPercent.textContent = Math.round(stats.activity) + '%';
        
        if (stimulationBar) stimulationBar.style.width = stats.stimulation + '%';
        if (stimulationPercent) stimulationPercent.textContent = Math.round(stats.stimulation) + '%';
        
        if (emotionalBar) emotionalBar.style.width = stats.emotional + '%';
        if (emotionalPercent) emotionalPercent.textContent = Math.round(stats.emotional) + '%';
        
        // Calculate overall health as average of all stats
        const overall = (stats.hunger + stats.thirst + stats.tired + stats.social + stats.activity + stats.stimulation + stats.emotional) / 7;
        if (overallHealthBar) overallHealthBar.style.width = overall + '%';
        if (overallHealthPercent) overallHealthPercent.textContent = Math.round(overall) + '%';
      }

      function spendCoins(cost) {
        if (coins >= cost) {
          coins -= cost;
          localStorage.setItem('coins', coins);
          if (coinCountEl) coinCountEl.textContent = coins;
          return true;
        }
        return false;
      }

      function setZenzyEmotion(index) {
        const emotion = zenzyEmotions[index % zenzyEmotions.length];
        if (!emotion) return;
        zenzyEmotionIndex = index;
        localStorage.setItem('zenzyEmotionId', emotion.id);
        if (zenzyAvatar) {
          zenzyAvatar.src = getEmotionImage(emotion);
        }
        if (zenzySpeech) {
          const lines = emotion.lines || [];
          const line = lines.length ? lines[Math.floor(Math.random() * lines.length)] : 'I feel okay.';
          zenzySpeech.textContent = line;
        }
        
        // Adjust health bars based on emotion
        if (emotion.id === 'tired') {
          // Tired emotion: set tired bar to low (25%)
          updateHealthStat('tired', 25, true);
        } else if (emotion.id === 'angry') {
          // Angry emotion: set emotional bar to red side (85%)
          updateHealthStat('emotional', 85, true);
        } else if (emotion.id === 'sad') {
          // Sad emotion: set emotional bar to blue side (25%)
          updateHealthStat('emotional', 25, true);
        } else if (emotion.id === 'normal') {
          // Normal emotion: set emotional bar to center (55%)
          updateHealthStat('emotional', 55, true);
        }
      }

      function setRandomZenzyEmotion() {
        let nextIndex = Math.floor(Math.random() * zenzyEmotions.length);
        if (zenzyEmotions.length > 1 && nextIndex === zenzyEmotionIndex) {
          nextIndex = (nextIndex + 1) % zenzyEmotions.length;
        }
        setZenzyEmotion(nextIndex);
      }

      // Emotional activity data - activities for cheering up and calming down based on emotion
      const emotionalActivityData = {
        normal: {
          cheerUp: [
            { name: '🎮 Play a Game', desc: 'Fun and engaging!' },
            { name: '🎵 Dance to Music', desc: 'Get moving and groove!' }
          ],
          calmDown: [
            { name: '📖 Read a Story', desc: 'Relaxing and peaceful' },
            { name: '🧘 Take Deep Breaths', desc: 'Simple and helpful' }
          ]
        },
        angry: {
          cheerUp: [
            { name: '🎨 Draw or Color', desc: 'Express your feelings' },
            { name: '🎵 Sing a Song', desc: 'Let it out!', },
            { name: '💪 Do Some Exercises', desc: 'Release that energy' }
          ],
          calmDown: [
            { name: '🧘 Meditation', desc: 'Calm your mind' },
            { name: '🌊 Breathing Exercise', desc: 'In and out, slowly' },
            { name: '🎵 Listen to Calm Music', desc: 'Soothe your emotions' },
            { name: '⏳ Take a Timeout', desc: 'Just sit quietly for a bit' }
          ]
        },
        sad: {
          cheerUp: [
            { name: '🎮 Play a Game', desc: 'Have some fun!' },
            { name: '😄 Watch Something Funny', desc: 'Laugh it out' },
            { name: '🎵 Dance to Upbeat Music', desc: 'Feel the beat!' },
            { name: '🎤 Sing Your Favorite Song', desc: 'Sing it loud!' }
          ],
          calmDown: [
            { name: '🫂 Snuggle Time', desc: 'Cozy and warm' },
            { name: '📖 Read a Comforting Story', desc: 'Feel better' },
            { name: '🌈 Look at Pretty Pictures', desc: 'Inspire yourself' }
          ]
        },
        tired: {
          cheerUp: [
            { name: '🎮 Play a Fun Game', desc: 'Energize yourself' },
            { name: '🎵 Dance to Upbeat Music', desc: 'Wake up with fun!' },
            { name: '🥗 Have a Healthy Snack', desc: 'Boost your energy' }
          ],
          calmDown: [
            { name: '😴 Take a Power Nap', desc: 'Rest and recharge' },
            { name: '🧘 Gentle Stretching', desc: 'Ease your body' },
            { name: '🎵 Relaxing Music', desc: 'Help yourself unwind' }
          ]
        }
      };

      // Helper function to get random items from array
      function getRandomActivities(activities, count = 3) {
        const shuffled = [...activities].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, Math.min(count, activities.length));
      }

      function showCheerUpActivities(emotionIndex) {
        if (!cheerUpActivities) return;
        cheerUpActivities.innerHTML = '';
        
        // Get emotion ID from zenzyEmotions array
        const emotion = zenzyEmotions[emotionIndex % zenzyEmotions.length];
        const emotionId = emotion ? emotion.id : 'normal';
        
        // Get activities for this emotion
        const allActivities = emotionalActivityData[emotionId]?.cheerUp || emotionalActivityData['normal'].cheerUp;
        
        // Get 3 random activities
        const activities = getRandomActivities(allActivities, 3);
        
        activities.forEach((activity, idx) => {
          const btn = document.createElement('button');
          btn.className = 'submit-button shop-action';
          btn.style.display = 'flex';
          btn.style.flexDirection = 'column';
          btn.style.alignItems = 'flex-start';
          btn.style.padding = '10px';
          btn.innerHTML = `<strong>${activity.name}</strong><small style="color: #999; margin-top: 4px;">${activity.desc}</small>`;
          btn.onclick = function(e) {
            e.stopPropagation();
            performEmotionalActivity(activity.name, emotionId, 'cheerUp');
          };
          cheerUpActivities.appendChild(btn);
        });
      }

      function showCalmDownActivities(emotionIndex) {
        if (!calmDownActivities) return;
        calmDownActivities.innerHTML = '';
        
        // Get emotion ID from zenzyEmotions array
        const emotion = zenzyEmotions[emotionIndex % zenzyEmotions.length];
        const emotionId = emotion ? emotion.id : 'normal';
        
        // Get activities for this emotion
        const allActivities = emotionalActivityData[emotionId]?.calmDown || emotionalActivityData['normal'].calmDown;
        
        // Get 3 random activities
        const activities = getRandomActivities(allActivities, 3);
        
        activities.forEach((activity, idx) => {
          const btn = document.createElement('button');
          btn.className = 'submit-button shop-action';
          btn.style.display = 'flex';
          btn.style.flexDirection = 'column';
          btn.style.alignItems = 'flex-start';
          btn.style.padding = '10px';
          btn.innerHTML = `<strong>${activity.name}</strong><small style="color: #999; margin-top: 4px;">${activity.desc}</small>`;
          btn.onclick = function(e) {
            e.stopPropagation();
            performEmotionalActivity(activity.name, emotionId, 'calmDown');
          };
          calmDownActivities.appendChild(btn);
        });
      }

      function performEmotionalActivity(activityName, emotionId, activityType) {
        // Close the activity modal
        if (activityType === 'cheerUp') {
          hideModal(cheerUpModal);
        } else {
          hideModal(calmDownModal);
        }
        
        // Show result modal with loading state
        showModal(emotionalActivityResultModal);
        if (emotionalActivityTitle) {
          emotionalActivityTitle.textContent = 'Activity in progress...';
        }
        if (emotionalActivityMessage) {
          emotionalActivityMessage.textContent = activityName;
        }
        
        // After 2 seconds, show completion message
        setTimeout(() => {
          // Update emotional stat
          updateHealthStat('emotional', 25);
          
          // Show result message
          if (emotionalActivityTitle) {
            emotionalActivityTitle.textContent = '✨ Great Job!';
          }
          
          // Create personalized message based on emotion
          let resultMsg = 'Zenzy is feeling a little better! ';
          if (emotionId === 'angry') {
            resultMsg = activityType === 'cheerUp' 
              ? 'Zenzy is feeling less frustrated now! 😊' 
              : 'Zenzy is calmer and more relaxed! 😌';
          } else if (emotionId === 'sad') {
            resultMsg = activityType === 'cheerUp'
              ? 'Zenzy is smiling again! 😊'
              : 'Zenzy feels more comforted now. 🥰';
          } else if (emotionId === 'tired') {
            resultMsg = activityType === 'cheerUp'
              ? 'Zenzy feels more energized! 💪'
              : 'Zenzy is feeling more rested. 😴';
          }
          
          if (emotionalActivityMessage) {
            emotionalActivityMessage.textContent = resultMsg;
          }
        }, 2000);
        
        // Close modal after 4 seconds total
        setTimeout(() => {
          hideModal(emotionalActivityResultModal);
          setRandomZenzyEmotion();
        }, 4500);
      }

      function setZenzyToSleep(method) {
        if (!zenzyAvatar) return;
        
        // Update health stats based on sleep method
        updateHealthStat('tired', 40);
        updateHealthStat('emotional', 20);
        if (method === 'meditate') {
          updateHealthStat('emotional', 30); // Meditation helps regulation more
        }
        
          zenzyAvatar.src = 'Images/Zenzy baby/Tired zenzy.png';
        if (zenzySpeech) {
          const messages = {
            music: 'The music is so relaxing... 😴',
            meditate: 'I feel so peaceful... 😴',
            story: 'What a lovely story... 😴'
          };
          zenzySpeech.textContent = messages[method] || 'Time for sleep... 😴';
        }
        setShopMessage('Zenzy is sleeping peacefully!');
        
        // Return to normal emotion after 60 seconds
        setTimeout(function() {
          setRandomZenzyEmotion();
        }, 60000);
      }

      function initZenzyEmotion() {
        const mood = localStorage.getItem('zenzyMood') || 'sad';
        if (mood === 'sad') {
          const sadIndex = zenzyEmotions.findIndex(e => e.id === 'sad');
          if (sadIndex >= 0) {
            setZenzyEmotion(sadIndex);
            return;
          }
        }
        const savedId = localStorage.getItem('zenzyEmotionId');
        if (savedId) {
          const foundIndex = zenzyEmotions.findIndex(e => e.id === savedId);
          if (foundIndex >= 0) {
            setZenzyEmotion(foundIndex);
            return;
          }
        }
        setZenzyEmotion(0);
      }

      function setAdoptedZenzyState() {
        if (zenzyAvatar) {
          zenzyAvatar.src = 'Images/Zenzy baby/Sad zenzy.png';
        }
        if (zenzySpeech) {
          zenzySpeech.textContent = 'Can you find me somewhere to stay?';
        }
        localStorage.setItem('zenzyMood', 'sad');
        localStorage.setItem('zenzyEmotionId', 'sad');
      }

      function setZenzyShelterVisibility(isHome) {
        if (zenzyWallpaper) {
          zenzyWallpaper.style.display = isHome ? 'block' : 'none';
          zenzyWallpaper.style.opacity = isHome ? '1' : '0';
        }
        if (zenzyCarpet) {
          zenzyCarpet.style.display = isHome ? 'block' : 'none';
          zenzyCarpet.style.opacity = isHome ? '1' : '0';
        }
        if (zenzyWallLeft) {
          zenzyWallLeft.style.display = isHome ? 'block' : 'none';
        }
        if (zenzyWallRight) {
          zenzyWallRight.style.display = isHome ? 'block' : 'none';
        }
        if (zenzyToys) {
          zenzyToys.style.display = isHome ? 'flex' : 'none';
        }
        if (zenzyBackground) {
          zenzyBackground.style.opacity = isHome ? '0' : '1';
          zenzyBackground.style.pointerEvents = isHome ? 'none' : 'auto';
        }
        // Hide friend when not home or on day out
        const dayOut = localStorage.getItem('zenzyOnDayOut') || '';
        if(zenzyAvatarFriend){
          zenzyAvatarFriend.style.display = (dayOut === 'friend') ? 'block' : 'none';
        }
      }

      function setAdoptedZenzyState() {
        if (zenzyAvatar) {
          zenzyAvatar.src = 'Images/Zenzy baby/Sad zenzy.png';
        }
        if (zenzySpeech) {
          zenzySpeech.textContent = 'Can you find me somewhere to stay?';
        }
        localStorage.setItem('zenzyMood', 'sad');
        localStorage.setItem('zenzyEmotionId', 'sad');
      }

      function setZenzyCelebrating() {
        localStorage.setItem('zenzyMood', 'normal');
        if (zenzyAvatar) {
          zenzyAvatar.src = 'Images/Zenzy baby/celabrating Zenzy.png';
        }
        if (zenzySpeech) {
          zenzySpeech.textContent = 'Yay! Thank you for helping me!';
        }
      }

      function updateZenzyPageForStage() {
        if (!zenzyPage) return;
        if (adoptMessage) adoptMessage.textContent = '';
        if (zenzyStage === 'adopt_ready') {
          if (zenzyStatusText) zenzyStatusText.textContent = 'You earned enough ZP!';
          if (zenzyEggState) zenzyEggState.style.display = 'none';
          if (zenzySadState) zenzySadState.style.display = 'flex';
        } else {
          if (zenzyStatusText) zenzyStatusText.textContent = 'Can you help it?';
          if (zenzyEggState) zenzyEggState.style.display = 'flex';
          if (zenzySadState) zenzySadState.style.display = 'none';
        }
      }

      function initZenzyBackground() {
        const homeUnlocked = isZenzyHomeUnlocked();
        const fallback = homeUnlocked ? 'Images/Backgrounds/Bedroom.png' : 'Images/Backgrounds/Junkyard.png';
        const savedBg = localStorage.getItem('zenzyBackgroundImage') || fallback;
        const bgToUse = homeUnlocked ? savedBg : 'Images/Backgrounds/Junkyard.png';
        if (zenzyBackground) {
          zenzyBackground.src = bgToUse;
        }
        if (!homeUnlocked) {
          localStorage.setItem('zenzyBackgroundImage', 'Images/Backgrounds/Junkyard.png');
        }
      }

      function updateTakeHomeButton() {
        const takeHomeSection = document.getElementById('takeHomeSection');
        if (!takeHomeSection) return;
        if (isZenzyHomeUnlocked()) {
          takeHomeSection.style.display = 'none';
        } else {
          takeHomeSection.style.display = 'flex';
        }
      }

      function updateShopSectionsVisibility() {
        const homeUnlocked = isZenzyHomeUnlocked();
        const careSection = document.getElementById('careSection');
        const dayOutSection = document.getElementById('dayOutSection');
        const wallpaperSection = document.getElementById('wallpaperSection');
        const carpetSection = document.getElementById('carpetSection');
        const toysSection = document.getElementById('toysSection');
        const furnitureSection = document.getElementById('furnitureSection');
        const specialSection = document.getElementById('specialSection');
        const eggsSection = document.getElementById('eggsSection');
        const hasArtSupplies = localStorage.getItem('zenzyHasArtSupplies') === 'true';
        const hasBooks = localStorage.getItem('zenzyHasBooks') === 'true';
        const hasPC = localStorage.getItem('zenzyHasPC') === 'true';
        
        const displayValue = homeUnlocked ? 'flex' : 'none';
        if (careSection) careSection.style.display = displayValue;
        if (doArtBtn) doArtBtn.style.display = (homeUnlocked && hasArtSupplies) ? 'inline-block' : 'none';
        if (readZenzyBtn) readZenzyBtn.style.display = (homeUnlocked && hasBooks) ? 'inline-block' : 'none';
        if (playPCBtn) playPCBtn.style.display = (homeUnlocked && hasPC) ? 'inline-block' : 'none';
        if (dayOutSection) dayOutSection.style.display = displayValue;
        if (wallpaperSection) wallpaperSection.style.display = displayValue;
        if (carpetSection) carpetSection.style.display = displayValue;
        if (toysSection) toysSection.style.display = displayValue;
        if (furnitureSection) furnitureSection.style.display = displayValue;
        if (specialSection) specialSection.style.display = displayValue;
        if (eggsSection) {
          const eggInventory = parseInt(localStorage.getItem('collectedEggCount') || '0', 10);
          eggsSection.style.display = eggInventory > 0 ? 'flex' : 'none';
          if (eggInventoryCount) eggInventoryCount.textContent = eggInventory;
          if (combineEggBtn) combineEggBtn.style.display = (homeUnlocked && eggInventory > 0) ? 'inline-block' : 'none';
          if (hatchEggBtn) hatchEggBtn.style.display = eggInventory > 0 ? 'inline-block' : 'none';
        }
        
        // Only show evolve button if zenzy has already evolved
        if (evolveZenzyBtn) {
          const hasEvolved = getEvolvedSet() !== null;
          evolveZenzyBtn.style.display = hasEvolved ? 'inline-block' : 'none';
        }
      }

      function updateCounts() {
        // Update zenzy count from collection
        const zenzyCollectionCount = parseInt(localStorage.getItem('zenzyCollectionCount') || '1', 10);
        if (zenzyCount) zenzyCount.textContent = zenzyCollectionCount;
        
        // Update egg count from egg hunt
        const collectedEggCount = parseInt(localStorage.getItem('collectedEggCount') || '0', 10);
        if (eggCount) eggCount.textContent = collectedEggCount;
      }

      function applyDecor() {
        const wallpaper = localStorage.getItem('zenzyWallpaper') || '#f5f5f5';
        const carpet = localStorage.getItem('zenzyCarpet') || '#e2e2e2';
        if (zenzyWallpaper) {
          zenzyWallpaper.style.background = wallpaper;
        }
        if (zenzyCarpet) {
          zenzyCarpet.style.background = carpet;
        }
      }

      function updateZenzyAfterPurchase(message) {
        setShopMessage(message || 'Thanks for helping!');
        setZenzyCelebrating();
        setTimeout(function() {
          setRandomZenzyEmotion();
        }, 60000);
      }

      function setEggHuntBackground(index) {
        const safeIndex = index % eggHuntBackgrounds.length;
        const bg = eggHuntBackgrounds[safeIndex];
        if (eggHuntBackground) {
          eggHuntBackground.src = bg;
        }
        localStorage.setItem('eggHuntIndex', safeIndex.toString());
        
        // Show egg on every 3rd search
        const totalVisits = parseInt(localStorage.getItem('eggHuntTotalVisits') || '0', 10);
        const isEggLocation = (totalVisits > 0 && totalVisits % 3 === 0);
        
        if (eggHuntEgg) {
          eggHuntEgg.style.display = isEggLocation ? 'block' : 'none';
        }
        if (eggHuntCollect) {
          eggHuntCollect.style.display = isEggLocation ? 'inline-block' : 'none';
        }
      }

      function playCrackingSequence(onComplete) {
        if (!zenzyEggClick) {
          if (onComplete) onComplete();
          return;
        }
        zenzyEggClick.classList.remove('hatching');
        zenzyEggClick.src = 'Images/Egg.png';
        setTimeout(function() {
          zenzyEggClick.src = 'Images/Cracking egg 1.png';
        }, 200);
        setTimeout(function() {
          zenzyEggClick.src = 'Images/Cracking egg 2.png';
        }, 700);
        setTimeout(function() {
          zenzyEggClick.classList.add('hatching');
        }, 900);
        setTimeout(function() {
          createZenzyHatchBurst();
        }, 1350);
        setTimeout(function() {
          zenzyEggClick.classList.remove('hatching');
          if (onComplete) onComplete();
        }, 1900);
      }

      function createZenzyHatchBurst() {
        if (!zenzyPage) return;
        const scene = zenzyPage.querySelector('.zenzy-scene');
        if (!scene) return;
        const burst = document.createElement('div');
        burst.className = 'zenzy-hatch-burst';
        scene.appendChild(burst);
        setTimeout(function() {
          burst.remove();
        }, 900);
      }

      updateZenzyPageForStage();
      updateZenzyNameDisplays();
      updateHomeZenzyVisibility();
      initZenzyBackground();
      updateTakeHomeButton();
      updateShopSectionsVisibility();
      updateCounts();
      applyDecor();
      setZenzyShelterVisibility(isZenzyHomeUnlocked());
      if (zenzyStage === 'adopted' && !isZenzyHomeUnlocked()) {
        setAdoptedZenzyState();
      } else {
        initZenzyEmotion();
      }
      renderZenzyToys();
      enableZenzyAvatarDrag();
      initializeHealthStats();
      updateHealthBars();

      if (zenzyStage === 'egg' || zenzyStage === 'adopt_ready') {
        showScreen(zenzyPage);
      } else if (zenzyStage === 'adopting') {
        showScreen(petAdoptionScreen);
      } else if (zenzyStage === 'adopted' && !isZenzyHomeUnlocked()) {
        enableZenzyAvatarDrag();
        updateHealthBars();
        showScreen(petShop);
      } else {
        showHomeScreen();
      }

      if (zenzyStageEl) {
        zenzyStageEl.onclick = function() {
          if (zenzyStage === 'adopted' && !isZenzyHomeUnlocked()) {
            setAdoptedZenzyState();
            return;
          }
          setRandomZenzyEmotion();
        };
      }

      if (feedZenzyBtn) {
        feedZenzyBtn.onclick = function(e) {
          e.stopPropagation();
          if (spendCoins(50)) {
            updateZenzyAfterPurchase('Thanks for the food!');
            triggerFoodFeeding();
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (drinkZenzyBtn) {
        drinkZenzyBtn.onclick = function(e) {
          e.stopPropagation();
          if (spendCoins(50)) {
            updateZenzyAfterPurchase('Thanks for the drink!');
            triggerDrinking();
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (playZenzyBtn) {
        playZenzyBtn.onclick = function(e) {
          e.stopPropagation();
          if (spendCoins(50)) {
            updateZenzyAfterPurchase('Play time!');
            triggerPlaying();
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (doArtBtn) {
        doArtBtn.onclick = function(e) {
          e.stopPropagation();
          if (spendCoins(50)) {
            updateZenzyAfterPurchase('Art time!');
            triggerArt();
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (readZenzyBtn) {
        readZenzyBtn.onclick = function(e) {
          e.stopPropagation();
          if (spendCoins(50)) {
            updateZenzyAfterPurchase('Story time!');
            triggerReading();
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (playPCBtn) {
        playPCBtn.onclick = function(e) {
          e.stopPropagation();
          if (spendCoins(50)) {
            updateZenzyAfterPurchase('Gaming time!');
            triggerPC();
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (sleepZenzyBtn) {
        sleepZenzyBtn.onclick = function(e) {
          e.stopPropagation();
          if (spendCoins(50)) {
            showModal(zenzySleepModal);
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (sleepMusicOption) {
        sleepMusicOption.onclick = function() {
          hideModal(zenzySleepModal);
          setZenzyToSleep('music');
        };
      }

      if (sleepMeditateOption) {
        sleepMeditateOption.onclick = function() {
          hideModal(zenzySleepModal);
          setZenzyToSleep('meditate');
        };
      }

      if (sleepStoryOption) {
        sleepStoryOption.onclick = function() {
          hideModal(zenzySleepModal);
          setZenzyToSleep('story');
        };
      }

      if (cheerZenzyBtn) {
        cheerZenzyBtn.onclick = function(e) {
          e.stopPropagation();
          if (spendCoins(50)) {
            const currentEmotion = localStorage.getItem('zenzyEmotionId') || '0';
            showCheerUpActivities(parseInt(currentEmotion));
            showModal(cheerUpModal);
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (calmZenzyBtn) {
        calmZenzyBtn.onclick = function(e) {
          e.stopPropagation();
          if (spendCoins(50)) {
            const currentEmotion = localStorage.getItem('zenzyEmotionId') || '0';
            showCalmDownActivities(parseInt(currentEmotion));
            showModal(calmDownModal);
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (closeCheerUpModal) {
        closeCheerUpModal.onclick = function() {
          hideModal(cheerUpModal);
        };
      }

      if (closeCalmDownModal) {
        closeCalmDownModal.onclick = function() {
          hideModal(calmDownModal);
        };
      }

      if (closeEmotionalActivityModal) {
        closeEmotionalActivityModal.onclick = function() {
          hideModal(emotionalActivityResultModal);
        };
      }

      if (goToQuestsBtn) {
        goToQuestsBtn.addEventListener('click', function(e) {
          e.preventDefault();
          hideModal(insufficientZpModal);
          showScreen(questsScreen);
        });
      }

      if (closeInsufficientZpBtn) {
        closeInsufficientZpBtn.onclick = function() {
          hideModal(insufficientZpModal);
        };
      }

      if (takeZenzyHomeBtn) {
        takeZenzyHomeBtn.onclick = function(e) {
          e.stopPropagation();
          if (isZenzyHomeUnlocked()) return;
          if (zenzyHomeConfirmModal) {
            showModal(zenzyHomeConfirmModal);
          }
        };
      }

      if (zenzyHomeConfirmNo) {
        zenzyHomeConfirmNo.onclick = function() {
          hideModal(zenzyHomeConfirmModal);
        };
      }

      if (zenzyHomeConfirmYes) {
        zenzyHomeConfirmYes.onclick = function() {
          hideModal(zenzyHomeConfirmModal);
          if (spendCoins(100)) {
            localStorage.setItem('zenzyHomeUnlocked', 'true');
            setZenzyBackgroundImage('Images/Backgrounds/Bedroom.png');
            setZenzyShelterVisibility(true);
            updateTakeHomeButton();
            updateShopSectionsVisibility();
            updateCounts();
            updateZenzyAfterPurchase('Welcome home!');
          } else if (zenzyHomeModal) {
            showModal(zenzyHomeModal);
          }
        };
      }

      if (decorButtons && decorButtons.length) {
        decorButtons.forEach(function(btn) {
          btn.onclick = function(e) {
            e.stopPropagation();
            const type = btn.dataset.type;
            const color = btn.dataset.color;
            if (!type || !color) return;
            if (spendCoins(100)) {
              if (type === 'wallpaper') {
                localStorage.setItem('zenzyWallpaper', color);
              } else if (type === 'carpet') {
                localStorage.setItem('zenzyCarpet', color);
              }
              applyDecor();
              updateZenzyAfterPurchase('The room looks cozy!');
            } else {
              showInsufficientZpModal();
            }
          };
        });
      }

      if (toyButtons && toyButtons.length) {
        toyButtons.forEach(function(btn) {
          btn.onclick = function(e) {
            e.stopPropagation();
            const toy = btn.dataset.toy || 'toy';
            const cost = parseInt(btn.dataset.cost || '0', 10);
            if (spendCoins(cost)) {
              let toys = [];
              try { toys = JSON.parse(localStorage.getItem('zenzyToys') || '[]'); } catch (err) { toys = []; }
              if (toys.indexOf(toy) === -1) {
                toys.push(toy);
                localStorage.setItem('zenzyToys', JSON.stringify(toys));
              }
              if (toy === 'art-supplies') {
                localStorage.setItem('zenzyHasArtSupplies', 'true');
                if (doArtBtn) doArtBtn.style.display = 'inline-block';
              }
              if (toy === 'books') {
                localStorage.setItem('zenzyHasBooks', 'true');
                if (readZenzyBtn) readZenzyBtn.style.display = 'inline-block';
              }
              if (toy === 'pc' || toy === 'computer') {
                localStorage.setItem('zenzyHasPC', 'true');
                if (playPCBtn) playPCBtn.style.display = 'inline-block';
              }
              renderZenzyToys();
              updateZenzyAfterPurchase('New toy! Zenzy is excited.');
            } else {
              showInsufficientZpModal();
            }
          };
        });
      }

      if (dayOutButtons && dayOutButtons.length) {
        dayOutButtons.forEach(function(btn) {
          btn.onclick = function(e) {
            e.stopPropagation();
            const location = btn.dataset.location;
            
            // Award coins
            awardCoins(10);
            
            // Update health stats
            if(location === 'friend'){
              updateHealthStat('social', 25);
              updateHealthStat('emotional', 15);
              updateHealthStat('activity', 10);
            } else {
              updateHealthStat('activity', 20);
              updateHealthStat('emotional', 10);
              updateHealthStat('social', 5);
            }
            
            if(location === 'friend') {
              // Visit Friend - show bedroom with friend's zenzy
              const originalWallpaper = zenzyWallpaper?.style.background;
              const originalCarpet = zenzyCarpet?.style.background;
              const originalStageOverflow = zenzyStageEl?.style.overflow;
              
              // Change to bedroom
              if(zenzyStageEl) {
                zenzyStageEl.style.backgroundImage = "url('Images/Backgrounds/Bedroom.png')";
                zenzyStageEl.style.backgroundSize = 'cover';
                zenzyStageEl.style.backgroundPosition = 'center';
                zenzyStageEl.style.overflow = 'visible';
              }
              if(zenzyWallpaper) zenzyWallpaper.style.display = 'none';
              if(zenzyCarpet) zenzyCarpet.style.display = 'none';
              
              // Create friend's zenzy avatar
              const friendZenzy = document.createElement('img');
              friendZenzy.src = 'Images/Zenzy baby/Normal Zenzy.png';
              friendZenzy.style.position = 'absolute';
              friendZenzy.style.left = '25%';
              friendZenzy.style.bottom = '15px';
              friendZenzy.style.transform = 'translateX(-50%)';
              friendZenzy.style.width = '120px';
              friendZenzy.style.height = 'auto';
              friendZenzy.style.zIndex = '21';
              friendZenzy.id = 'friendZenzy';
              if(zenzyStageEl) zenzyStageEl.appendChild(friendZenzy);
              
              // Move main zenzy to the right
              const originalLeft = zenzyAvatar?.style.left;
              const originalZindex = zenzyAvatar?.style.zIndex;
              if(zenzyAvatar) {
                zenzyAvatar.style.left = '75%';
                zenzyAvatar.style.zIndex = '20';
              }
              
              // Show thank you message
              const thankYouMsg = document.createElement('div');
              thankYouMsg.style.position = 'absolute';
              thankYouMsg.style.top = '10px';
              thankYouMsg.style.left = '50%';
              thankYouMsg.style.transform = 'translateX(-50%)';
              thankYouMsg.style.fontSize = '18px';
              thankYouMsg.style.fontWeight = 'bold';
              thankYouMsg.style.color = '#1fa7a7';
              thankYouMsg.style.textShadow = '0 2px 4px rgba(0,0,0,0.3)';
              thankYouMsg.style.zIndex = '25';
              thankYouMsg.style.textAlign = 'center';
              thankYouMsg.textContent = 'Yay! Friend time! 👫';
              if(zenzyStageEl) zenzyStageEl.appendChild(thankYouMsg);
              
              // After 10 seconds, restore normal view
              setTimeout(function() {
                // Restore wallpaper and carpet
                if(zenzyWallpaper) zenzyWallpaper.style.display = 'block';
                if(zenzyCarpet) zenzyCarpet.style.display = 'block';
                
                // Clear background
                if(zenzyStageEl) {
                  zenzyStageEl.style.backgroundImage = 'none';
                  zenzyStageEl.style.overflow = originalStageOverflow || 'hidden';
                }
                
                // Remove friend zenzy
                const friendZenzyEl = document.getElementById('friendZenzy');
                if(friendZenzyEl) friendZenzyEl.remove();
                
                // Restore main zenzy position
                if(zenzyAvatar) {
                  zenzyAvatar.style.left = originalLeft || '50%';
                  zenzyAvatar.style.zIndex = originalZindex || '20';
                }
                
                // Remove message
                thankYouMsg.remove();
                
                setRandomZenzyEmotion();
              }, 10000);
            } else {
              // Forest or Park - hide stage and show background
              if(zenzyStageEl) zenzyStageEl.style.display = 'none';
              if(zenzyAvatar) zenzyAvatar.style.display = 'none';
              if(zenzyToys) zenzyToys.style.display = 'none';
              
              // Get background image
              const backgroundMap = {
                forest: 'Images/Backgrounds/Forest Background.png',
                park: 'Images/Backgrounds/Park background.png'
              };
              const bgImage = backgroundMap[location];
              if (!bgImage) return;
              
              // Show background image temporarily
              const tempBgContainer = document.createElement('div');
              tempBgContainer.style.position = 'absolute';
              tempBgContainer.style.inset = '0';
              tempBgContainer.style.backgroundImage = `url('${bgImage}')`;
              tempBgContainer.style.backgroundSize = 'cover';
              tempBgContainer.style.backgroundPosition = 'center';
              tempBgContainer.style.borderRadius = '14px';
              tempBgContainer.style.zIndex = '100';
              const zenzyStageContainer = document.querySelector('.zenzy-stage-container');
              if(zenzyStageContainer) zenzyStageContainer.appendChild(tempBgContainer);
              
              // Show thank you message
              const thankYouMsg = document.createElement('div');
              thankYouMsg.style.position = 'absolute';
              thankYouMsg.style.top = '50%';
              thankYouMsg.style.left = '50%';
              thankYouMsg.style.transform = 'translate(-50%, -50%)';
              thankYouMsg.style.fontSize = '20px';
              thankYouMsg.style.fontWeight = 'bold';
              thankYouMsg.style.color = 'white';
              thankYouMsg.style.textShadow = '0 2px 4px rgba(0,0,0,0.5)';
              thankYouMsg.style.zIndex = '101';
              thankYouMsg.style.textAlign = 'center';
              thankYouMsg.textContent = 'Thanks for the fun day!';
              tempBgContainer.appendChild(thankYouMsg);
              
              // After 10 seconds, restore normal view
              setTimeout(function() {
                if(zenzyStageContainer && tempBgContainer.parentNode === zenzyStageContainer) {
                  zenzyStageContainer.removeChild(tempBgContainer);
                }
                if(zenzyStageEl) zenzyStageEl.style.display = 'block';
                if(zenzyAvatar) zenzyAvatar.style.display = 'block';
                if(zenzyToys) zenzyToys.style.display = 'flex';
                setRandomZenzyEmotion();
              }, 10000);
            }
          };
        });
      }

      if (searchEggBtn) {
        searchEggBtn.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          if (spendCoins(500)) {
            updateZenzyAfterPurchase('Searching for eggs...');
            // Increment total visits on each search
            const totalVisits = parseInt(localStorage.getItem('eggHuntTotalVisits') || '0', 10);
            localStorage.setItem('eggHuntTotalVisits', (totalVisits + 1).toString());
            const savedIndex = parseInt(localStorage.getItem('eggHuntIndex') || '0', 10) || 0;
            setEggHuntBackground(savedIndex);
            showScreen(eggHuntScreen);
          } else {
            showInsufficientZpModal();
          }
        });
      }

      if (evolveZenzyBtn) {
        evolveZenzyBtn.onclick = function(e) {
          e.stopPropagation();
          if (spendCoins(1000)) {
            // Get or create evolved set - maintain same color per emotion
            let evolvedSet = getEvolvedSet() || {};
            
            // If no evolved set exists, create one with random colors
            if(Object.keys(evolvedSet).length === 0){
              const chosenImage = evolveImages[Math.floor(Math.random() * evolveImages.length)];
              const colorPrefix = chosenImage.replace('Images/', '').replace(' evolve.png', '').replace(' Evolve.png', '');
              
              // Map each emotion to the evolved version
              zenzyEmotions.forEach(function(emotion) {
                if(emotion.id === 'normal'){
                  evolvedSet[emotion.id] = chosenImage;
                } else {
                  // Try to use color-specific emotion images (e.g., Red evolve angry.png)
                  // If they don't exist, fallback to base evolved image
                  evolvedSet[emotion.id] = 'Images/' + colorPrefix + ' evolve ' + emotion.id + '.png';
                }
              });
              
              // Add eating, drinking, and playing states
              evolvedSet['eating'] = 'Images/' + colorPrefix + ' evolve eat.png';
              evolvedSet['drinking'] = 'Images/' + colorPrefix + ' evolve drink.png';
              evolvedSet['playing'] = 'Images/' + colorPrefix + ' evolve play.png';
              
              localStorage.setItem('zenzyEvolvedSet', JSON.stringify(evolvedSet));
            }
            
            setZenzyCelebrating();
            setTimeout(function() {
              setRandomZenzyEmotion();
            }, 60000);
            setShopMessage('Zenzy evolved!');
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (combineEggBtn) {
        combineEggBtn.onclick = function(e) {
          e.stopPropagation();
          const eggCount = parseInt(localStorage.getItem('collectedEggCount') || '0', 10);
          if (eggCount <= 0) {
            setShopMessage('No eggs available.', true);
            return;
          }
          
          // Use one egg to power up current zenzy
          const newEggCount = eggCount - 1;
          localStorage.setItem('collectedEggCount', newEggCount);
          
          // Update displays
          if (eggInventoryCount) eggInventoryCount.textContent = newEggCount;
          if (eggInventoryCount) eggInventoryCount.textContent = newEggCount;

          // Place egg with Zenzy in the room
          if (zenzyStageEl) {
            const existingEgg = document.getElementById('zenzyEggGift');
            if (existingEgg) existingEgg.remove();
            const eggImg = document.createElement('img');
            eggImg.id = 'zenzyEggGift';
            eggImg.src = 'Images/Egg.png';
            eggImg.alt = 'Zenzy egg';
            eggImg.style.position = 'absolute';
            eggImg.style.width = '60px';
            eggImg.style.height = 'auto';
            eggImg.style.left = '62%';
            eggImg.style.bottom = '18px';
            eggImg.style.zIndex = '18';
            eggImg.style.pointerEvents = 'none';
            zenzyStageEl.appendChild(eggImg);
            eggImg.style.pointerEvents = 'auto';
            enableZenzyEggDrag(eggImg);
          }
          
          // Show celebration
          showCelebration('Egg combined with Zenzy! Zenzy is now more powerful! 💪');
          
          // Hide buttons if no eggs left
          if (newEggCount === 0) {
            if (combineEggBtn) combineEggBtn.style.display = 'none';
            if (hatchEggBtn) hatchEggBtn.style.display = 'none';
          }
        };
      }

      if (hatchEggBtn) {
        hatchEggBtn.onclick = function(e) {
          e.stopPropagation();
          const eggCount = parseInt(localStorage.getItem('collectedEggCount') || '0', 10);
          if (eggCount <= 0) {
            setShopMessage('No eggs available.', true);
            return;
          }
          
          if (spendCoins(10000)) {
            // Use one egg to hatch a new zenzy
            const newEggCount = eggCount - 1;
            localStorage.setItem('collectedEggCount', newEggCount);
            
            // Increment zenzy collection count
            const zenzyCollectionCount = parseInt(localStorage.getItem('zenzyCollectionCount') || '1', 10);
            localStorage.setItem('zenzyCollectionCount', zenzyCollectionCount + 1);
            
            // Update displays
            if (eggCount) eggCount.textContent = newEggCount;
            if (zenzyCount) zenzyCount.textContent = zenzyCollectionCount + 1;
            if (eggInventoryCount) eggInventoryCount.textContent = newEggCount;
            
            // Show celebration
            showCelebration('A new Zenzy hatched! You now have ' + (zenzyCollectionCount + 1) + ' Zenzy! 🐣');
            
            // Hide buttons if no eggs left
            if (newEggCount === 0) {
              if (combineEggBtn) combineEggBtn.style.display = 'none';
              if (hatchEggBtn) hatchEggBtn.style.display = 'none';
            }
          } else {
            showInsufficientZpModal();
          }
        };
      }

      if (eggHuntNext) {
        eggHuntNext.onclick = function() {
          const current = parseInt(localStorage.getItem('eggHuntIndex') || '0', 10) || 0;
          const nextIndex = (current + 1) % eggHuntBackgrounds.length;
          
          // Increment total visits counter
          const totalVisits = parseInt(localStorage.getItem('eggHuntTotalVisits') || '0', 10);
          localStorage.setItem('eggHuntTotalVisits', (totalVisits + 1).toString());
          
          setEggHuntBackground(nextIndex);
        };
      }

      if (eggHuntCollect) {
        eggHuntCollect.onclick = function() {
          // Award coins for collecting egg
          awardCoins(500);
          
          // Track collected egg in localStorage
          const currentEggs = parseInt(localStorage.getItem('collectedEggCount') || '0', 10);
          localStorage.setItem('collectedEggCount', currentEggs + 1);
          
          // Update egg count display
          if (eggCount) eggCount.textContent = currentEggs + 1;
          
          // Hide egg and collect button
          if (eggHuntEgg) eggHuntEgg.style.display = 'none';
          if (eggHuntCollect) eggHuntCollect.style.display = 'none';
          
          // Show message
          showCelebration('You found an egg! +500 ZP 🥚');
        };
      }

      if (eggHuntBack) {
        eggHuntBack.onclick = function() {
          enableZenzyAvatarDrag();
          updateHealthBars();
          showScreen(petShop);
        };
      }

      if (zenzyEggClick) {
        zenzyEggClick.onclick = function() {
          showModal(zenzyHelpModal);
        };
      }

      if (zenzyHelpNo) {
        zenzyHelpNo.onclick = function() {
          hideModal(zenzyHelpModal);
        };
      }

      if (zenzyHelpYes) {
        zenzyHelpYes.onclick = function() {
          hideModal(zenzyHelpModal);
          showModal(zenzyHelpInfo);
          setZenzyStage('helping');
        };
      }

      if (zenzyHelpInfoOk) {
        zenzyHelpInfoOk.onclick = function() {
          hideModal(zenzyHelpInfo);
          showHomeScreen();
        };
      }

      if (zenzyHomeModalOk) {
        zenzyHomeModalOk.onclick = function() {
          hideModal(zenzyHomeModal);
          showScreen(questsScreen);
        };
      }

      if (collectZenzyBtn) {
        collectZenzyBtn.onclick = function() {
          // Show celebration first
          showCelebration(function() {
            // After celebration, show hatching message
            if (zenzyHatchingModal) {
              showModal(zenzyHatchingModal);
            }
            
            // Wait 2 seconds, then start hatching sequence
            setTimeout(function() {
              if (zenzyHatchingModal) {
                hideModal(zenzyHatchingModal);
              }
              setZenzyStage('adopting');
              if (adoptMessage) adoptMessage.textContent = '';
              if (zenzyStatusText) zenzyStatusText.textContent = 'It is hatching...';
              if (zenzyEggState) zenzyEggState.style.display = 'flex';
              if (zenzySadState) zenzySadState.style.display = 'none';
              showScreen(zenzyPage);
              playCrackingSequence(function() {
                showScreen(petAdoptionScreen);
              });
            }, 2000);
          });
        };
      }

      if (adoptZenzyBtn) {
        adoptZenzyBtn.onclick = function() {
          const nameValue = zenzyNameInput ? zenzyNameInput.value.trim() : '';
          if (nameValue.length < 2) {
            return;
          }
          localStorage.setItem('zenzyName', nameValue);
          localStorage.setItem('zenzyHomeUnlocked', 'false');
          setZenzyBackgroundImage('Images/Backgrounds/Junkyard.png');
          setZenzyStage('adopted');
          setAdoptedZenzyState();
          setZenzyShelterVisibility(false);
          updateZenzyNameDisplays();
          updateHomeZenzyVisibility();
          updateTakeHomeButton();
          updateShopSectionsVisibility();
          updateCounts();
          enableZenzyAvatarDrag();
          updateHealthBars();
          // Show Zenzy in junkyard with only Take Zenzy home option
          showScreen(petShop);
        };
      }
    });