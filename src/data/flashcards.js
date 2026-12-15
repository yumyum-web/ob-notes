export const SECTIONS = [
  {
    id: 'lesson-1',
    lessonNumber: '01',
    title: 'Introduction to Organizational Behaviour',
    subtitle: 'Nature of work, alienation, Hawthorne studies, contingency & the organizational iceberg',
    color: {
      bg: '#23395B',       // Matte Deep Cobalt
      fg: '#F7F6F2',
      muted: '#B8C5D9',
      chipBg: '#314D78',
    },
    cards: [
      {
        id: 'l1-work',
        front: 'Work & Its Five Core Functions',
        back: {
          type: 'list',
          intro: 'An activity that produces something of value for other people. It fulfills 5 core functions:',
          items: [
            { label: 'Economic', text: 'income & material survival' },
            { label: 'Social', text: 'fellowship, friendships & belonging' },
            { label: 'Social status', text: 'community standing & prestige' },
            { label: 'Identity & self-esteem', text: 'answers "Who am I?" and proves worth' },
            { label: 'Self-actualisation', text: 'realizing full creative & personal potential' },
          ],
        },
      },
      {
        id: 'l1-self-esteem',
        front: 'How work builds self-esteem',
        back: {
          type: 'list',
          intro: 'Work builds self-worth through two psychological mechanisms:',
          items: [
            { label: 'Mastery & competence', text: 'proving control over oneself and the environment ("I can actually do something demanding")' },
            { label: 'Reassurance of social worth', text: 'producing something of value for others ("I have something meaningful to offer")' },
          ],
        },
      },
      {
        id: 'l1-self-actualisation',
        front: 'Self-actualisation',
        back: 'The realization and fulfillment of one’s full human, creative, and intellectual potential—the pinnacle (highest level) of Maslow’s Hierarchy of Needs.',
      },
      {
        id: 'l1-alienation',
        front: 'Alienation',
        back: {
          type: 'list',
          intro: 'Psychological estrangement (feeling isolated & disconnected) when work fails personal needs:',
          items: [
            { label: 'Powerlessness', text: 'zero control or autonomy over tasks and tools' },
            { label: 'Meaninglessness', text: 'daily labor feels disconnected from any real purpose' },
            { label: 'Normlessness (Anomie)', text: 'rules and moral guideposts break down' },
          ],
        },
      },
      {
        id: 'l1-powerlessness',
        front: 'Powerlessness',
        back: 'A facet of alienation where a worker feels like an interchangeable cog in a machine with zero control, autonomy, or say over their tasks and work environment.',
      },
      {
        id: 'l1-meaninglessness',
        front: 'Meaninglessness',
        back: 'A facet of alienation where an employee cannot see how their daily tasks produce societal value or connect to the larger organizational picture.',
      },
      {
        id: 'l1-normlessness',
        front: 'Normlessness (Anomie)',
        back: 'A state of disorientation when workplace rules, ethics, or social expectations break down, leaving employees unsure what behaviour is right or rewarded.',
      },
      {
        id: 'l1-ob-def',
        front: 'Organizational Behaviour (OB) & Its 3 Goals',
        back: {
          type: 'list',
          intro: 'The systematic study of what people do in an organization and how their behaviour affects performance:',
          items: [
            { label: 'Understand', text: 'explain why individuals and teams act as they do' },
            { label: 'Predict', text: 'anticipate how people will respond to changes or rules' },
            { label: 'Influence', text: 'guide behaviour to improve well-being and effectiveness' },
          ],
        },
      },
      {
        id: 'l1-ob-determinants',
        front: 'Three Determinants (Levels) of OB',
        back: {
          type: 'steps',
          intro: 'OB investigates behaviour across three interconnected levels of analysis:',
          items: [
            { label: 'Individual Level (Micro)', text: 'personality, attitudes, perception, motivation & learning' },
            { label: 'Group Level (Meso)', text: 'teams, communication, leadership, power & conflict' },
            { label: 'Structural Level (Macro)', text: 'organizational culture, hierarchy, job design & policies' },
          ],
        },
      },
      {
        id: 'l1-multidisciplinary',
        front: 'Multidisciplinary foundations of OB',
        back: {
          type: 'list',
          intro: 'OB is an applied behavioural science built on six disciplines:',
          columns: 2,
          items: [
            { label: 'Psychology', text: 'individual mind (core)' },
            { label: 'Sociology', text: 'social systems & roles' },
            { label: 'Social Psychology', text: 'group impact on person' },
            { label: 'Anthropology', text: 'cultures & rituals' },
            { label: 'Political Science', text: 'power & politics' },
            { label: 'Neuroscience', text: 'brain & neurochemistry' },
          ],
        },
      },
      {
        id: 'l1-hawthorne-studies',
        front: 'Hawthorne Studies (1924–1932)',
        back: {
          type: 'compare',
          intro: 'Elton Mayo & Roethlisberger’s experiments at Western Electric shattered mechanistic Taylorism:',
          columns: [
            {
              heading: 'Original 1930s View',
              items: [
                'Output rose even when lights were dimmed to moonlight.',
                'Concluded empathy, supportive supervision & social climate drove performance.',
              ],
            },
            {
              heading: 'Modern Re-Analysis',
              items: [
                'Incentive pay and small group size mattered.',
                'Being singled out gave workers intense group pride & status.',
              ],
            },
          ],
        },
      },
      {
        id: 'l1-hawthorne-effect',
        front: 'Hawthorne Effect',
        back: 'The psychological phenomenon where individuals alter or improve their behaviour and productivity simply because they know they are being observed and given special attention.',
      },
      {
        id: 'l1-contingency',
        front: 'Contingency approach (No absolutes in OB)',
        back: {
          type: 'formula',
          expression: 'X  →  Y   (only under condition Z)',
          text: 'Because humans are complex and diverse, "one-size-fits-all" laws fail. Cause X leads to outcome Y only when moderated by situational contingency variables Z.',
        },
      },
      {
        id: 'l1-iceberg',
        front: 'The Organizational Iceberg',
        back: {
          type: 'compare',
          intro: 'Hellriegel’s model ("what sinks ships is what sailors cannot see"):',
          columns: [
            {
              heading: 'Overt Tip (Above Water)',
              items: ['Formal goals', 'Org hierarchy', 'Written policies', 'Technology & finances'],
            },
            {
              heading: 'Covert Mass (Below Water)',
              items: ['Attitudes & perceptions', 'Informal group norms', 'Power struggles & politics', 'Trust & hidden fears'],
            },
          ],
        },
      },
      {
        id: 'l1-overt-covert',
        front: 'Overt vs. Covert organizational aspects',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Overt (Open & Formal)',
              items: ['Visible, explicit, and documented in org charts, contracts, and handbooks.'],
            },
            {
              heading: 'Covert (Hidden & Informal)',
              items: ['Submerged psychological dynamics—unspoken norms, politics, and resentment.'],
            },
          ],
        },
      },
      {
        id: 'l1-ontological',
        front: 'Ontological ambiguity of organizations',
        back: 'Ontology asks what physically exists. Organizations have "ontological ambiguity" because you cannot physically touch or kick them—they are socially constructed webs of human relationships and shared promises.',
      },
      {
        id: 'l1-unique-hr',
        front: 'Why the "Human Resource" is unique',
        back: {
          type: 'list',
          intro: 'Unlike machines or capital, people are never owned by the organization and bring:',
          items: [
            { label: 'Perceptual filters', text: 'unique interpretations of workplace reality' },
            { label: 'Emotional histories', text: 'personal fears, hopes & sensitivities' },
            { label: 'Ingrained attitudes', text: 'pre-existing views toward authority & fairness' },
            { label: 'Core management task', text: 'integrating the individual and the organization' },
          ],
        },
      },
      {
        id: 'l1-katz-skills',
        front: 'Katz’s Three Managerial Skills',
        back: {
          type: 'list',
          intro: 'Three skill sets whose relative importance shifts across management tiers:',
          items: [
            { label: 'Technical skills', text: 'specialized domain execution (peaks at operational/supervisory level)' },
            { label: 'Human skills', text: 'interpersonal leadership & empathy (equally vital at ALL levels)' },
            { label: 'Conceptual skills', text: 'seeing the whole organization & strategy (peaks at C-suite level)' },
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-2',
    lessonNumber: '02',
    title: 'Attitudes & Job Satisfaction',
    subtitle: 'Attitude formation, ABC model, cognitive dissonance, job satisfaction, EVLN & OCB',
    color: {
      bg: '#8C3B2B',       // Matte Terracotta Rust
      fg: '#F7F6F2',
      muted: '#E6C2BA',
      chipBg: '#A64A38',
    },
    cards: [
      {
        id: 'l2-individual-differences',
        front: 'Individual Differences: Double-Edged Sword',
        back: {
          type: 'compare',
          intro: 'Effective leadership starts with self-awareness and managing both sides of diversity:',
          columns: [
            {
              heading: 'Positive Potential',
              items: ['Sparks creativity, cross-disciplinary innovation, and rich problem-solving.'],
            },
            {
              heading: 'Destructive Risk',
              items: ['Clashing personalities and values can trigger friction, politics, and frustration.'],
            },
          ],
        },
      },
      {
        id: 'l2-managing-change',
        front: 'Managing people through externally imposed change',
        back: {
          type: 'list',
          intro: 'Because workplace change causes acute stress, managers must:',
          items: [
            { label: 'Emotional sensitivity', text: 'detect employee anxiety and coping struggles early' },
            { label: 'Reshape mindsets', text: 'help teams build constructive mental models of the change' },
            { label: 'Self-regulation', text: 'manage their own stress so they do not project panic' },
          ],
        },
      },
      {
        id: 'l2-attitude',
        front: 'Attitude & Predisposition',
        back: 'An evaluative statement or judgment (favorable or unfavorable) toward objects, people, or events. It reflects a persistent predisposition—an internal tendency to respond a certain way before a situation even occurs.',
      },
      {
        id: 'l2-belief-vs-value',
        front: 'Beliefs vs. Values vs. Attitudes',
        back: {
          type: 'list',
          intro: 'Three distinct evaluative constructs often confused in analysis:',
          items: [
            { label: 'Belief ("What is real?")', text: 'descriptive statement about perceived facts' },
            { label: 'Value ("What should be?")', text: 'prescriptive moral conviction about what is right or desirable' },
            { label: 'Attitude ("How do I feel?")', text: 'evaluative predisposition toward a specific target' },
          ],
        },
      },
      {
        id: 'l2-attitude-formation',
        front: 'Three Approaches to Attitude Formation',
        back: {
          type: 'list',
          intro: 'Modern OB combines all three in an Interactionist Synthesis:',
          items: [
            { label: 'Dispositional (Barry Staw)', text: 'stable internal personality traits make some people happy/unhappy across any job' },
            { label: 'Situational', text: 'attitudes emerge directly from external job conditions (pay, tasks, boss)' },
            { label: 'Social-Info-Processing (SIP)', text: 'Pfeffer & Salancik: coworkers’ cues & "socially constructed realities" shape attitudes' },
          ],
        },
      },
      {
        id: 'l2-tripartite',
        front: 'Tripartite (ABC) Model of Attitudes',
        back: {
          type: 'list',
          intro: 'Every attitude has three intertwined parts:',
          items: [
            { label: 'Cognition', text: 'factual belief / evaluation ("My pay is below market")' },
            { label: 'Affect', text: 'emotional feeling ("I feel angry and undervalued")' },
            { label: 'Behaviour', text: 'action or intention to act ("I will look for another job")' },
          ],
        },
      },
      {
        id: 'l2-psych-iceberg',
        front: 'The Psychological Iceberg of an Individual',
        back: {
          type: 'steps',
          intro: 'From visible surface behaviour down to the deepest personal core:',
          items: [
            { label: 'Behaviour (Above Water)', text: 'overt words & actions visible to others' },
            { label: 'Values, Standards & Judgments', text: 'just below the waterline; filters right from wrong' },
            { label: 'Attitudes', text: 'middle submerged layer creating readiness to act' },
            { label: 'Motives, Ethics & Beliefs', text: 'deepest hidden core driving the whole person' },
          ],
        },
      },
      {
        id: 'l2-cognitive-dissonance',
        front: 'Cognitive dissonance (Leon Festinger)',
        back: {
          type: 'list',
          intro: 'Unpleasant mental tension when behaviour conflicts with attitudes. Strength depends on 3 moderators:',
          items: [
            { label: 'Importance', text: 'how deeply the person values the conflicting belief' },
            { label: 'Degree of control', text: 'how much personal choice the person had' },
            { label: 'Rewards', text: 'high external rewards reduce the need to change internal beliefs' },
          ],
        },
      },
      {
        id: 'l2-behavioural-justification',
        front: 'Behavioural justification',
        back: 'A psychological defense where a person rationalizes or alters their beliefs after taking an action so their mindset matches their past behaviour, restoring cognitive consistency.',
      },
      {
        id: 'l2-job-satisfaction',
        front: 'Job satisfaction & Its 5 Core Dimensions (JDI)',
        back: {
          type: 'list',
          intro: 'A positive emotional state resulting from evaluating five salient job dimensions:',
          columns: 2,
          items: [
            'The work itself',
            'Pay & compensation',
            'Promotional opportunities',
            'Supervision quality',
            'Coworker relations',
          ],
        },
      },
      {
        id: 'l2-discrepancy',
        front: 'Discrepancy Theory of satisfaction',
        back: {
          type: 'formula',
          expression: 'Satisfaction = Outcomes Received − Expectations Held',
          text: 'Satisfaction stems not from absolute pay alone, but from whether actual job outcomes meet or exceed what the employee expected.',
        },
      },
      {
        id: 'l2-survey-drawbacks',
        front: 'Two drawbacks of satisfaction rating scales',
        back: {
          type: 'list',
          intro: 'Two methodological flaws when measuring attitudes via questionnaires:',
          items: [
            { label: 'Self-report bias', text: 'assumes respondents are willing and able to report honest feelings' },
            { label: 'Semantic equivalence flaw', text: 'falsely assumes survey words mean the exact same thing to everyone' },
          ],
        },
      },
      {
        id: 'l2-evln',
        front: 'EVLN Framework (Dissatisfaction Responses)',
        back: {
          type: 'list',
          intro: 'Classifies employee responses along Active/Passive & Constructive/Destructive axes:',
          columns: 2,
          items: [
            { label: 'Exit (Active–Destructive)', text: 'quitting or transferring' },
            { label: 'Voice (Active–Constructive)', text: 'suggesting fixes to boss' },
            { label: 'Loyalty (Passive–Constructive)', text: 'waiting optimistically' },
            { label: 'Neglect (Passive–Destructive)', text: 'lateness, absenteeism, errors' },
          ],
        },
      },
      {
        id: 'l2-job-involvement',
        front: 'Job involvement',
        back: 'Refers to the degree to which an individual is personally interested in, cognitively absorbed by, and committed to their assigned work tasks.',
      },
      {
        id: 'l2-psych-empowerment',
        front: 'Psychological empowerment',
        back: {
          type: 'list',
          intro: 'Employees’ intrinsic belief in four empowerment dimensions:',
          columns: 2,
          items: [
            { label: 'Impact', text: 'influence over work environment' },
            { label: 'Competence', text: 'confidence in own technical capability' },
            { label: 'Meaningfulness', text: 'caring deeply about the task' },
            { label: 'Self-determination', text: 'perceived autonomy & choice' },
          ],
        },
      },
      {
        id: 'l2-org-commitment',
        front: 'Organizational commitment & Its 3 Forms',
        back: {
          type: 'list',
          intro: 'Identifying with an organization’s goals and wishing to remain a member:',
          items: [
            { label: 'Affective commitment', text: 'staying out of genuine emotional attachment (the gold standard)' },
            { label: 'Continuance commitment', text: 'staying only because the financial/career cost of leaving is too high' },
            { label: 'Normative commitment', text: 'staying out of moral obligation or loyalty duty' },
          ],
        },
      },
      {
        id: 'l2-pos',
        front: 'Perceived Organizational Support (POS)',
        back: {
          type: 'list',
          intro: 'Extent to which employees believe the company values their contribution and cares for their well-being. Driven by:',
          items: [
            { label: 'Fair rewards', text: 'equitable pay, promotions & recognition' },
            { label: 'Employee voice', text: 'having a say in decisions that affect them' },
            { label: 'Supportive supervision', text: 'empathetic managers who back their team' },
          ],
        },
      },
      {
        id: 'l2-engagement',
        front: 'Employee engagement',
        back: 'An individual’s deep involvement with, satisfaction with, and enthusiasm/passion for their work. Global studies show only 17%–29% of workers are highly engaged.',
      },
      {
        id: 'l2-ocb',
        front: 'Organizational Citizenship Behaviour (OCB)',
        back: 'Discretionary (voluntary) extra-role behaviour outside formal job duties—like helping newcomers, volunteering, or speaking positively about the firm—that promotes team effectiveness (though excessive pressure risks burnout).',
      },
    ],
  },
  {
    id: 'lesson-3',
    lessonNumber: '03',
    title: 'Personality, Dark Triad & Values',
    subtitle: 'MBTI, Big Five (OCEAN), Dark Triad, situation strength, TAT, Rokeach, Holland & Hofstede',
    color: {
      bg: '#2D4F3E',       // Matte Forest Sage
      fg: '#F7F6F2',
      muted: '#BFD4C8',
      chipBg: '#3D6953',
    },
    cards: [
      {
        id: 'l3-personality',
        front: 'Personality: Heredity vs. Environment',
        back: {
          type: 'compare',
          intro: 'Enduring patterns of thinking, feeling, and behaving (stabilize in adulthood):',
          columns: [
            {
              heading: 'Heredity (Biological)',
              items: ['Twin studies prove genetics dictate ~50%+ of personality traits.'],
            },
            {
              heading: 'Environment (Social)',
              items: ['Culture, early family upbringing, and social norms shape how traits are expressed.'],
            },
          ],
        },
      },
      {
        id: 'l3-mbti',
        front: 'Myers-Briggs Type Indicator (MBTI)',
        back: {
          type: 'list',
          intro: '100-question test classifying people into 16 types across 4 dichotomies:',
          columns: 2,
          items: [
            { label: 'E vs. I', text: 'Extraverted / Introverted' },
            { label: 'S vs. N', text: 'Sensing / Intuitive' },
            { label: 'T vs. F', text: 'Thinking / Feeling' },
            { label: 'J vs. P', text: 'Judging / Perceiving' },
          ],
        },
      },
      {
        id: 'l3-mbti-flaws',
        front: 'Why psychologists critique the MBTI',
        back: {
          type: 'list',
          intro: 'Useful for self-reflection, but rejected for hiring due to four flaws:',
          items: [
            { label: 'Bimodal fallacy', text: 'forces continuous traits into rigid either/or boxes (no middle ground)' },
            { label: 'Low reliability', text: 'people frequently get different types on retesting' },
            { label: 'Static assumption', text: 'ignores how situations alter human behaviour' },
            { label: 'Zero predictive validity', text: 'does not predict actual job performance' },
          ],
        },
      },
      {
        id: 'l3-big-five',
        front: 'The Big Five Model (OCEAN)',
        back: {
          type: 'list',
          intro: 'The scientifically validated trait model measuring five continuous spectrums:',
          items: [
            { label: 'Openness', text: 'curiosity, creativity & fascination with novelty' },
            { label: 'Conscientiousness', text: 'reliability, discipline, organization & persistence' },
            { label: 'Extraversion', text: 'gregariousness (sociability), assertiveness & energy' },
            { label: 'Agreeableness', text: 'warmth, trust, empathy & cooperation' },
            { label: 'Neuroticism', text: 'stress reactivity vs. calm emotional stability' },
          ],
        },
      },
      {
        id: 'l3-conscientiousness',
        front: 'Conscientiousness (Workplace Impact)',
        back: 'Measures reliability, self-discipline, organization, and persistence. It is the single strongest universal predictor of high job performance across all occupations, though extreme scorers may resist rapid change.',
      },
      {
        id: 'l3-extraversion',
        front: 'Extraversion vs. Introversion',
        back: {
          type: 'compare',
          intro: 'Captures comfort with social stimulation and interpersonal energy:',
          columns: [
            {
              heading: 'Extraversion',
              items: ['Gregarious (sociable) & assertive', 'Energized by people and external action'],
            },
            {
              heading: 'Introversion',
              items: ['Reserved, reflective & quiet', 'Drained by excessive sensory stimulation'],
            },
          ],
        },
      },
      {
        id: 'l3-agreeableness',
        front: 'Agreeableness: High vs. Low Scorers',
        back: {
          type: 'compare',
          intro: 'Measures an individual’s propensity to defer to and cooperate with others:',
          columns: [
            {
              heading: 'High Agreeableness',
              items: ['Warm, trusting, cooperative, and empathetic team players.'],
            },
            {
              heading: 'Low Agreeableness',
              items: ['Cold, skeptical, antagonistic, and prioritize self-interest.'],
            },
          ],
        },
      },
      {
        id: 'l3-neuroticism',
        front: 'Emotional Stability vs. Neuroticism',
        back: {
          type: 'compare',
          intro: 'Measures ability to withstand workplace stress and pressure:',
          columns: [
            {
              heading: 'Emotionally Stable',
              items: ['Calm, self-confident, and secure under high pressure.'],
            },
            {
              heading: 'High Neuroticism',
              items: ['Prone to anxiety, insecurity, mood swings, and burnout.'],
            },
          ],
        },
      },
      {
        id: 'l3-openness',
        front: 'Openness to Experience',
        back: 'Measures range of interests and fascination with novelty. High scorers are imaginative, intellectually curious, and adaptable to change; low scorers are conventional and prefer familiar routines.',
      },
      {
        id: 'l3-pragmatic',
        front: 'Pragmatic (Vocabulary Build-Up)',
        back: 'Dealing with things sensibly and realistically based strictly on practical results ("if it works, use it") rather than theoretical ideals or sentimental moral rules.',
      },
      {
        id: 'l3-machiavellianism',
        front: 'Machiavellianism (High Mach)',
        back: {
          type: 'list',
          intro: 'A Dark Triad trait named after Niccolò Machiavelli:',
          items: [
            { label: 'Core mindset', text: 'pragmatic, emotionally detached, and believes "the ends justify the means"' },
            { label: 'Tactics', text: 'manipulates others, forms political alliances & exploits loose rules' },
            { label: 'Workplace outcome', text: 'wins short-term negotiations, but destroys long-term team trust' },
          ],
        },
      },
      {
        id: 'l3-narcissism',
        front: 'Narcissism & Narcissist',
        back: {
          type: 'list',
          intro: 'A Dark Triad trait named after the Greek myth of Narcissus:',
          items: [
            { label: 'Grandiosity', text: 'inflated sense of self-importance and superiority' },
            { label: 'Entitlement', text: 'craves constant admiration and special treatment' },
            { label: 'Fragile ego', text: 'low empathy for others and lashes out at constructive criticism' },
          ],
        },
      },
      {
        id: 'l3-charisma',
        front: 'Charisma',
        back: 'A compelling, magnetic personal charm that inspires devotion in others. Narcissists often use high charisma and bold vision to rise quickly into leadership roles despite toxic interpersonal habits.',
      },
      {
        id: 'l3-psychopathy',
        front: 'Workplace Psychopathy vs. Sociopathy',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Psychopathy',
              items: [
                'Innate callousness (cold lack of empathy)',
                'Zero guilt or remorse',
                'Calculating charm & "divide and rule" manipulation',
              ],
            },
            {
              heading: 'Sociopathy',
              items: [
                'Shaped heavily by environment',
                'Hot-headed, erratic & impulsive',
                'Struggles to maintain a calm mask',
              ],
            },
          ],
        },
      },
      {
        id: 'l3-bullying-types',
        front: 'Predatory vs. Instrumental Bullying',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Predatory Bullying',
              items: ['Tormenting vulnerable people purely for sadistic enjoyment and dominance.'],
            },
            {
              heading: 'Instrumental Bullying',
              items: ['Calculated aggression used as a tool to eliminate rivals or secure promotions.'],
            },
          ],
        },
      },
      {
        id: 'l3-dutton-survey',
        front: 'Dutton’s Psychopath Survey: Top vs. Least Professions',
        back: {
          type: 'compare',
          intro: 'Occupations with the highest and lowest concentration of psychopathic traits:',
          columns: [
            {
              heading: 'Most Psychopaths',
              items: ['1. CEO / Executive', '2. Lawyer', '3. Media personality', '4. Salesperson', '5. Surgeon'],
            },
            {
              heading: 'Least Psychopaths',
              items: ['1. Care aide', '2. Nurse', '3. Therapist', '4. Craftsperson', '5. Stylist / Teacher'],
            },
          ],
        },
      },
      {
        id: 'l3-situation-strength',
        front: 'Situation Strength Theory: Strong vs. Weak',
        back: {
          type: 'compare',
          intro: 'How strongly norms, rules, and cues dictate appropriate workplace behaviour:',
          columns: [
            {
              heading: 'Strong Situations',
              items: [
                'Rigid rules, tight monitoring & SOPs',
                'Everyone acts alike → Personality barely predicts behaviour',
              ],
            },
            {
              heading: 'Weak Situations',
              items: [
                'High autonomy, ambiguity & freedom',
                'Natural traits emerge → Personality strongly predicts behaviour',
              ],
            },
          ],
        },
      },
      {
        id: 'l3-situation-4cs',
        front: 'The 4 Cs of Situation Strength & Over-Control Risks',
        back: {
          type: 'list',
          intro: 'Four elements of situation strength (note: overly strong situations stifle creativity & morale):',
          columns: 2,
          items: [
            { label: 'Clarity', text: 'how clear job cues are' },
            { label: 'Consistency', text: 'whether cues align compatibly' },
            { label: 'Constraints', text: 'limits on personal freedom' },
            { label: 'Consequences', text: 'weight of decision outcomes' },
          ],
        },
      },
      {
        id: 'l3-tat',
        front: 'Trait Activation Theory (TAT)',
        back: 'Predicts that specific environmental events or incentives "switch on" latent personality traits—for example, commission bonuses activate Extraversion, while unsupportive peers reveal who is truly high in Agreeableness.',
      },
      {
        id: 'l3-rokeach',
        front: 'Rokeach Values: Terminal vs. Instrumental',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Terminal Values (Ends)',
              items: ['Desirable lifelong end-states or goals a person strives to achieve (prosperity, freedom, peace).'],
            },
            {
              heading: 'Instrumental Values (Means)',
              items: ['Preferable modes of conduct used to achieve terminal goals (honesty, self-discipline, kindness).'],
            },
          ],
        },
      },
      {
        id: 'l3-holland',
        front: 'Holland’s RIASEC Personality–Job Fit',
        back: {
          type: 'list',
          intro: '6 types on a hexagon (adjacent = congruent/compatible; opposite like R–S = incongruent):',
          columns: 2,
          items: [
            { label: 'Realistic (R)', text: 'physical, hands-on, tools' },
            { label: 'Investigative (I)', text: 'analytical, math & science' },
            { label: 'Artistic (A)', text: 'creative, unsystematic' },
            { label: 'Social (S)', text: 'helping, teaching, empathy' },
            { label: 'Enterprising (E)', text: 'leading, persuading, law/sales' },
            { label: 'Conventional (C)', text: 'orderly, rules, accounting' },
          ],
        },
      },
      {
        id: 'l3-po-fit',
        front: 'Person–Organization (P-O) Fit',
        back: 'Argues that people are attracted to and selected by organizations whose core cultural values match their own. Strong P-O fit predicts higher job satisfaction, organizational commitment, and lower turnover.',
      },
      {
        id: 'l3-hofstede',
        front: 'Hofstede’s 6 Cultural Dimensions',
        back: {
          type: 'list',
          intro: 'Six national cultural value dimensions governing global workplaces:',
          columns: 2,
          items: [
            { label: 'Power Distance', text: 'unequal hierarchy vs. egalitarian' },
            { label: 'Individualism', text: 'self ("I") vs. Collectivism ("We")' },
            { label: 'Masculinity', text: 'achievement vs. Feminine nurture' },
            { label: 'Uncertainty Avoidance', text: 'rules vs. comfort with ambiguity' },
            { label: 'Time Orientation', text: 'long-term vs. short-term focus' },
            { label: 'Indulgence', text: 'enjoying life vs. strict restraint' },
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-4',
    lessonNumber: '04',
    title: 'Emotions, Moods & Emotional Intelligence',
    subtitle: 'Temporal chain of affect, neurochemistry, emotional labour, AET & Goleman EQ',
    color: {
      bg: '#7E561E',       // Matte Warm Ochre
      fg: '#F7F6F2',
      muted: '#EAD6B7',
      chipBg: '#996A29',
    },
    cards: [
      {
        id: 'l4-affect-chain',
        front: 'Affect: Emotion → Feeling → Mood',
        back: {
          type: 'steps',
          intro: 'Affect is the broad umbrella covering all three states over time:',
          items: [
            { label: 'Emotion (Seconds)', text: 'intense ~6s biochemical reaction to a specific trigger event' },
            { label: 'Feeling (Minutes–Hours)', text: 'emotion absorbed into conscious thought & memory' },
            { label: 'Mood (Hours–Days)', text: 'diffused background state not tied to a single trigger' },
          ],
        },
      },
      {
        id: 'l4-cognitively-saturated',
        front: 'Why feelings are "cognitively saturated"',
        back: 'Feelings are called "cognitively saturated" because raw physical emotion chemicals become soaked with conscious thinking, personal memories, and interpretation—making feelings last longer than instant emotions.',
      },
      {
        id: 'l4-neurochemistry',
        front: 'Neurochemistry of Threat vs. Reward',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Threat Chemicals',
              items: [
                'Adrenaline (immediate fight-or-flight energy)',
                'Cortisol (stress & survival vigilance)',
              ],
            },
            {
              heading: 'Reward Chemicals',
              items: [
                'Dopamine (goal pleasure & drive)',
                'Oxytocin (interpersonal trust & bonding)',
                'Serotonin (status & calm serenity)',
              ],
            },
          ],
        },
      },
      {
        id: 'l4-pa-na',
        front: 'Positive Affect (PA) vs. Negative Affect (NA)',
        back: {
          type: 'compare',
          intro: 'The two baseline dimensions of human mood:',
          columns: [
            {
              heading: 'Positive Affect (PA)',
              items: ['High: excitement, enthusiasm, elation', 'Low: boredom, sluggishness, fatigue'],
            },
            {
              heading: 'Negative Affect (NA)',
              items: ['High: nervousness, stress, anxiety', 'Low: calmness, poise, serenity'],
            },
          ],
        },
      },
      {
        id: 'l4-rationality-emotions',
        front: 'Why emotions are essential for rationality & ethics',
        back: {
          type: 'list',
          intro: 'Brain-injury research refutes the myth that good decisions are emotionless:',
          items: [
            { label: 'Rationality', text: 'emotions provide the evaluative meaning needed to weigh choices' },
            { label: 'Depressive realism', text: 'people in a negative mood often detect truth and deception more accurately' },
            { label: 'Moral emotions', text: 'ethical choices rely on sympathy, guilt & righteous anger at injustice' },
          ],
        },
      },
      {
        id: 'l4-affect-intensity',
        front: 'Affect intensity',
        back: 'An internal personality difference in how strongly people experience identical emotions—affectively intense individuals feel both exuberant highs and crushing lows.',
      },
      {
        id: 'l4-sources-mood',
        front: 'Situational sources of emotions and moods',
        back: {
          type: 'list',
          intro: 'Key environmental drivers of daily workplace mood:',
          columns: 2,
          items: [
            { label: 'Time & Day', text: 'PA peaks evenings & Fri–Sun' },
            { label: 'Weather', text: 'zero real effect (illusory)' },
            { label: 'Sleep & Exercise', text: 'sleep loss spikes anger; exercise lifts PA' },
            { label: 'Social meals', text: 'epicurean (shared food) events boost mood' },
          ],
        },
      },
      {
        id: 'l4-emotional-labour',
        front: 'Emotional labour: Felt vs. Displayed emotions',
        back: {
          type: 'compare',
          intro: 'Expressing organizationally desired emotions during interpersonal work:',
          columns: [
            {
              heading: 'Felt Emotions',
              items: ['An individual’s authentic, genuine internal emotions.'],
            },
            {
              heading: 'Displayed Emotions',
              items: ['Emotions the organization requires workers to show for the job.'],
            },
          ],
        },
      },
      {
        id: 'l4-surface-vs-deep',
        front: 'Surface acting vs. Deep acting',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Surface Acting',
              items: ['Hiding inner feelings and faking outward expressions (forced smile); causes high exhaustion.'],
            },
            {
              heading: 'Deep Acting',
              items: ['Actively trying to feel the required emotion internally (empathy); far less exhausting.'],
            },
          ],
        },
      },
      {
        id: 'l4-emotional-dissonance',
        front: 'Emotional dissonance',
        back: 'The exhausting psychological tension when an employee must project one emotion externally while feeling the exact opposite internally—a leading cause of emotional exhaustion and burnout.',
      },
      {
        id: 'l4-aet',
        front: 'Affective Events Theory (AET)',
        back: {
          type: 'steps',
          intro: 'Explains how daily workplace events shape job performance and satisfaction:',
          items: [
            { label: 'Workplace Events', text: 'daily micro-hassles and uplifts occur on the job' },
            { label: 'Emotional Reactions', text: 'filtered by the worker’s personality & baseline mood' },
            { label: 'Attitudes & Behaviours', text: 'drives job satisfaction, OCB, effort, deviance & turnover' },
          ],
        },
      },
      {
        id: 'l4-gardner',
        front: 'Gardner’s Multiple Intelligences (1983)',
        back: {
          type: 'list',
          intro: 'Proposed 8 human intelligences beyond standard IQ (7 & 8 birthed EQ):',
          columns: 2,
          items: [
            '1. Linguistic',
            '2. Logical-Mathematical',
            '3. Musical',
            '4. Spatial',
            '5. Body-Kinesthetic',
            '6. Naturalist',
            '7. Intrapersonal (self)',
            '8. Interpersonal (others)',
          ],
        },
      },
      {
        id: 'l4-ei-def',
        front: 'Emotional Intelligence (Salovey & Mayer, 1990)',
        back: {
          type: 'steps',
          intro: 'Defined EI as a learnable three-part cognitive-emotional skill:',
          items: [
            { label: 'Perceive', text: 'accurately detect emotions in oneself and others' },
            { label: 'Understand', text: 'comprehend the causes and meaning of those emotions' },
            { label: 'Regulate', text: 'manage and adjust emotional states constructively' },
          ],
        },
      },
      {
        id: 'l4-goleman-eq',
        front: 'Goleman’s 2×2 EQ Competency Matrix',
        back: {
          type: 'list',
          intro: 'Crosses Self vs. Social with Recognition vs. Regulation:',
          columns: 2,
          items: [
            { label: 'Self-Awareness', text: 'knowing own feelings ("starts with you")' },
            { label: 'Social Awareness', text: 'Empathy (foundation social skill)' },
            { label: 'Self-Management', text: 'emotional self-control & adaptability' },
            { label: 'Relationship Mgmt', text: 'inspiring, coaching & resolving conflict' },
          ],
        },
      },
      {
        id: 'l4-emotion-regulation',
        front: 'Actionable emotion regulation strategies',
        back: {
          type: 'list',
          intro: 'Evidence-based ways to regulate emotions (unlike suppression, which backfires):',
          columns: 2,
          items: [
            'Mindfulness meditation',
            'Cognitive reappraisal',
            'Expressive journaling',
            'Slow deep breathing',
            'Physical exercise',
            'Setting healthy boundaries',
            'Self-compassion',
            'Seeking social support',
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-5',
    lessonNumber: '05',
    title: 'Perception & Individual Decision-Making',
    subtitle: 'Perceptual selectivity, attribution theory, bounded rationality, intuition & 7 cognitive biases',
    color: {
      bg: '#4A315A',       // Matte Plum Indigo
      fg: '#F7F6F2',
      muted: '#D5C3E0',
      chipBg: '#624378',
    },
    cards: [
      {
        id: 'l5-perception',
        front: 'Perception & Its 3 Shaping Factors',
        back: {
          type: 'list',
          intro: 'Organizing sensory impressions to give meaning to the environment (people act on perceived reality, not objective reality):',
          items: [
            { label: 'The Perceiver (Internal)', text: 'attitudes, personality, motives, past experience & expectations' },
            { label: 'The Target (External)', text: 'size, intensity, motion, novelty & similarity bias' },
            { label: 'The Situation (Context)', text: 'timing, work setting & social environment' },
          ],
        },
      },
      {
        id: 'l5-perception-process',
        front: 'Three stages of the Perception Process',
        back: {
          type: 'steps',
          intro: 'Information-processing flow from raw stimulus to action:',
          items: [
            { label: 'Receiving Stimuli', text: 'physiological input via the five sensory organs' },
            { label: 'Selection of Stimuli', text: 'filtering via external & internal attention factors' },
            { label: 'Organization', text: 'structuring via Grouping, Closure & Simplification' },
          ],
        },
      },
      {
        id: 'l5-external-selectivity',
        front: 'External Attention Factors (Perceptual Selectivity)',
        back: {
          type: 'list',
          intro: 'Six physical features of a stimulus that grab human attention:',
          columns: 2,
          items: [
            { label: 'Size', text: 'larger objects stand out' },
            { label: 'Intensity', text: 'loud sounds or bright lights' },
            { label: 'Repetition', text: 'repeated warnings stick' },
            { label: 'Novelty / Familiarity', text: 'unusual or familiar cues' },
            { label: 'Contrast', text: 'clashing against background' },
            { label: 'Motion', text: 'moving targets draw eyes' },
          ],
        },
      },
      {
        id: 'l5-perceptual-selectivity',
        front: 'Internal Factors in Perceptual Selectivity',
        back: {
          type: 'list',
          intro: 'Seven psychological filters inside the perceiver (Exam Favourite):',
          columns: 2,
          items: [
            { label: 'Self-concept', text: 'how you view yourself' },
            { label: 'Beliefs', text: 'what you assume is true' },
            { label: 'Expectations', text: 'seeing what you anticipate' },
            { label: 'Inner needs', text: 'noticing what satisfies needs' },
            { label: 'Response disposition', text: 'spotting familiar terms fast' },
            { label: 'Response salience', text: 'own professional lens' },
            { label: 'Perceptual defence', text: 'blocking threatening facts' },
          ],
        },
      },
      {
        id: 'l5-response-salience',
        front: 'Response salience vs. Response disposition',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Response Salience',
              items: ['Judging a problem solely through your own specialty (e.g., an accountant sees every crisis as a cost issue).'],
            },
            {
              heading: 'Response Disposition',
              items: ['Recognizing familiar, well-known stimuli much faster than unfamiliar ones.'],
            },
          ],
        },
      },
      {
        id: 'l5-perceptual-defence',
        front: 'Perceptual defence (Three Mechanisms)',
        back: {
          type: 'list',
          intro: 'Subconsciously screening out threatening or upsetting reality in three ways:',
          items: [
            { label: 'Denial', text: 'denying the conflicting information exists at all' },
            { label: 'Distortion', text: 'twisting the new fact so it fits old comfortable beliefs' },
            { label: 'Dismissal', text: 'admitting the fact, but writing it off as a rare exception' },
          ],
        },
      },
      {
        id: 'l5-perceptual-organization',
        front: 'Stage 3 Organization: Grouping, Closure & Simplification',
        back: {
          type: 'list',
          intro: 'Three Gestalt principles the brain uses to structure selected stimuli:',
          items: [
            { label: 'Grouping', text: 'bundling people or events together by similarity or proximity' },
            { label: 'Closure', text: 'mentally filling in missing gaps to form a complete story' },
            { label: 'Simplification', text: 'stripping away nuance to focus on headline features' },
          ],
        },
      },
      {
        id: 'l5-attribution',
        front: 'Attribution Theory (Harold Kelley)',
        back: 'Explains how we judge people differently depending on whether we attribute their behaviour to an Internal cause (under their personal control/character) or an External cause (forced by outside situation).',
      },
      {
        id: 'l5-attribution-cues',
        front: 'Attribution Cues: Distinctiveness, Consensus & Consistency',
        back: {
          type: 'compare',
          intro: 'How observers test whether a behaviour is External vs. Internal:',
          columns: [
            {
              heading: 'External Attribution',
              items: [
                'High Distinctiveness (unusual for them)',
                'High Consensus (everyone reacted same)',
                'Low Consistency (rare one-off event)',
              ],
            },
            {
              heading: 'Internal Attribution',
              items: [
                'Low Distinctiveness (acts like this everywhere)',
                'Low Consensus (only this person did it)',
                'High Consistency (repeats every time)',
              ],
            },
          ],
        },
      },
      {
        id: 'l5-shortcuts',
        front: 'Five shortcuts in judging others',
        back: {
          type: 'list',
          intro: 'Mental shortcuts that distort personnel evaluations:',
          items: [
            { label: 'Selective perception', text: 'filtering cues via personal interests and background' },
            { label: 'Halo effect', text: 'letting one standout trait color the whole impression' },
            { label: 'Contrast effect', text: 'judging someone by comparing them to the prior candidate' },
            { label: 'Social identity effect', text: 'favoring in-group members over out-group peers' },
            { label: 'Stereotyping', text: 'applying broad group generalizations to an individual' },
          ],
        },
      },
      {
        id: 'l5-decision-levels',
        front: 'Three Levels of Organizational Decision-Making',
        back: {
          type: 'steps',
          intro: 'Decision structure and scope across the management pyramid:',
          items: [
            { label: 'Strategic (C-Suite)', text: 'unstructured, long-term, broad internal & external scope' },
            { label: 'Tactical (Middle Managers)', text: 'semi-structured medium-term plans (where engineers enter mgmt)' },
            { label: 'Operational (Supervisors)', text: 'structured, daily, narrow & detailed execution' },
          ],
        },
      },
      {
        id: 'l5-bounded-rationality',
        front: 'Bounded Rationality vs. Classical Rational Choice',
        back: {
          type: 'compare',
          intro: 'Herbert Simon showed human minds face strict information, cognitive & time limits:',
          columns: [
            {
              heading: 'Classical Rationality',
              items: [
                'Assumes complete info & infinite brainpower',
                'Optimizes: finds the mathematical best choice',
              ],
            },
            {
              heading: 'Bounded Rationality',
              items: [
                'Simplifies complex problems to manageable models',
                'Satisfices: picks the first "good enough" option',
              ],
            },
          ],
        },
      },
      {
        id: 'l5-intuition',
        front: 'Intuitive decision-making (Biological Compass)',
        back: {
          type: 'list',
          intro: 'Fast, non-conscious, experience-born judgment balancing two biological drives:',
          items: [
            { label: 'Impulse', text: 'dopamine-fueled drive to chase immediate rewards' },
            { label: 'Intuition (Compass)', text: 'holistic pattern recognition synthesizing deep experience' },
            { label: 'Instinct', text: 'protective evolutionary reflex to avoid danger' },
          ],
        },
      },
      {
        id: 'l5-overconfidence',
        front: 'Overconfidence bias',
        back: 'Holding an inflated, unwarranted belief in one’s own judgment. Ironically strongest among those with the weakest intellect/interpersonal skill, blinding leaders to risks and contingency plans.',
      },
      {
        id: 'l5-anchoring',
        front: 'Anchoring bias',
        back: 'Fixating disproportionately on the first piece of information received (e.g., an initial salary number in a negotiation) and failing to adjust adequately for subsequent facts.',
      },
      {
        id: 'l5-confirmation',
        front: 'Confirmation bias',
        back: 'Actively seeking out information that reaffirms our past choices and pre-existing beliefs while discounting, doubting, or ignoring contradictory evidence.',
      },
      {
        id: 'l5-availability',
        front: 'Availability bias',
        back: 'Judging the likelihood of an event based on how easily vivid, emotional, or recent examples come to mind (e.g., fearing plane crashes more than car accidents).',
      },
      {
        id: 'l5-escalation',
        front: 'Escalation of commitment',
        back: 'Throwing good money/time after bad—increasing commitment to a failing project despite clear evidence it is doomed, driven by ego and fear of admitting personal failure.',
      },
      {
        id: 'l5-loss-aversion',
        front: 'Loss aversion & Hindsight bias',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Loss Aversion',
              items: ['Feeling the pain of a loss ~2× more intensely than the pleasure of an equal gain (causes status-quo paralysis).'],
            },
            {
              heading: 'Hindsight Bias',
              items: ['The "I knew it all along" fallacy—falsely believing after an event that you predicted it beforehand.'],
            },
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-6',
    lessonNumber: '06',
    title: 'Fundamentals of Group Behaviour',
    subtitle: 'Tuckman stages, punctuated equilibrium, norms, deviance, status, social loafing, groupthink & NGT',
    color: {
      bg: '#34495E',       // Matte Steel Slate
      fg: '#F7F6F2',
      muted: '#BCC9D6',
      chipBg: '#46617D',
    },
    cards: [
      {
        id: 'l6-group',
        front: 'Formal vs. Informal Groups',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Formal Groups',
              items: ['Defined by organizational structure with designated work assignments (command & task groups).'],
            },
            {
              heading: 'Informal Groups',
              items: ['Natural social alliances (interest & friendship groups) that heavily influence workplace morale.'],
            },
          ],
        },
      },
      {
        id: 'l6-tuckman',
        front: 'Tuckman’s Five-Stage Model',
        back: {
          type: 'steps',
          intro: 'Five stages of group development (groups can stall or regress to earlier stages):',
          items: [
            { label: 'Forming', text: 'polite uncertainty about purpose, structure & leadership' },
            { label: 'Storming', text: 'intragroup conflict over who controls the group' },
            { label: 'Norming', text: 'close relationships, camaraderie & shared expectations solidify' },
            { label: 'Performing', text: 'energy moves from getting to know each other to task execution' },
            { label: 'Adjourning', text: 'wrapping up activities & disbanding (for temporary groups)' },
          ],
        },
      },
      {
        id: 'l6-punctuated',
        front: 'Punctuated-Equilibrium Model',
        back: {
          type: 'steps',
          intro: 'How temporary deadline-driven groups actually pace their work:',
          items: [
            { label: 'Phase 1 Inertia', text: 'first meeting sets direction; group stays locked in low-speed inertia' },
            { label: 'Midpoint Transition (T/2)', text: 'alarm clock at exact halfway mark triggers revolutionary overhaul' },
            { label: 'Phase 2 Inertia', text: 'executes the new midpoint plan steadily' },
            { label: 'Final Burst', text: 'intense accelerated sprint to finish before the deadline' },
          ],
        },
      },
      {
        id: 'l6-six-properties',
        front: 'Six Defining Group Properties',
        back: {
          type: 'list',
          intro: 'Structural properties that govern group behaviour and performance:',
          columns: 2,
          items: [
            { label: '1. Roles', text: 'expected position behaviours' },
            { label: '2. Norms', text: 'unwritten group rules' },
            { label: '3. Status', text: 'socially defined rank' },
            { label: '4. Size', text: 'headcount & social loafing' },
            { label: '5. Cohesiveness', text: ' interpersonal bond strength' },
            { label: '6. Diversity', text: 'member variety & faultlines' },
          ],
        },
      },
      {
        id: 'l6-roles',
        front: 'Role perception, expectations & conflict',
        back: {
          type: 'list',
          intro: 'A role is a set of expected behaviour patterns attributed to a position:',
          items: [
            { label: 'Role perception', text: 'your own view of how you are supposed to act' },
            { label: 'Role expectations', text: 'how others believe you should act in that role' },
            { label: 'Role conflict', text: 'when compliance with one role clashes with another role' },
          ],
        },
      },
      {
        id: 'l6-norms-sanctions',
        front: 'Group norms & Social sanctions',
        back: {
          type: 'compare',
          intro: 'Unwritten rules governing performance, appearance, social conduct & resources:',
          columns: [
            {
              heading: 'Positive Sanctions',
              items: ['Rewards for conformity: praise, inclusion, and higher informal status.'],
            },
            {
              heading: 'Negative Sanctions',
              items: ['Punishments for violation: ridicule, rebuke, and social ostracism (exclusion).'],
            },
          ],
        },
      },
      {
        id: 'l6-deviance',
        front: 'Deviant Workplace Behaviour (2×2 Typology)',
        back: {
          type: 'list',
          intro: 'Voluntary behaviour that violates significant organizational norms:',
          columns: 2,
          items: [
            { label: 'Production deviance', text: 'leaving early, working slowly' },
            { label: 'Property deviance', text: 'sabotage, lying about hours, theft' },
            { label: 'Political deviance', text: 'favoritism, gossip, blaming peers' },
            { label: 'Personal aggression', text: 'harassment, verbal abuse' },
          ],
        },
      },
      {
        id: 'l6-status-sources',
        front: 'Group Status: 3 Sources & Interaction Effects',
        back: {
          type: 'list',
          intro: 'Status Characteristics Theory identifies 3 sources (note: high-status members speak more & resist norms, silencing juniors):',
          items: [
            { label: 'Power over others', text: 'control over group resources and outcomes' },
            { label: 'Ability to contribute', text: 'critical expertise toward group goals' },
            { label: 'Personal characteristics', text: 'positively valued traits (charisma, intelligence, seniority)' },
          ],
        },
      },
      {
        id: 'l6-social-loafing',
        front: 'Group Size & Social Loafing ("Free Riding")',
        back: {
          type: 'list',
          intro: 'Tendency for individuals to expend less effort working collectively than alone:',
          items: [
            { label: 'Causes', text: 'diffusion of responsibility and belief that others are not pulling their weight' },
            { label: 'Cultural factor', text: 'prevalent in individualistic Western cultures; rare in collectivist ones' },
            { label: 'Remedy', text: 'keep groups small (5–7) and track individual contributions visibly' },
          ],
        },
      },
      {
        id: 'l6-cohesiveness-matrix',
        front: 'Cohesiveness × Performance Norms Matrix',
        back: {
          type: 'compare',
          intro: 'Cohesiveness (strength of bond) only helps if performance norms are high:',
          columns: [
            {
              heading: 'High Coh + High Norms',
              items: ['Highest productivity (united around excellence).'],
            },
            {
              heading: 'High Coh + Low Norms',
              items: ['Lowest productivity (united to socialize & restrict output).'],
            },
          ],
        },
      },
      {
        id: 'l6-build-cohesiveness',
        front: 'Seven ways to encourage Group Cohesiveness',
        back: {
          type: 'list',
          intro: 'Actionable levers managers use to strengthen group bonds:',
          columns: 2,
          items: [
            '1. Make the group smaller',
            '2. Encourage goal agreement',
            '3. Increase time together',
            '4. Raise group status / entry bar',
            '5. Compete against rival groups',
            '6. Reward the group collectively',
            '7. Physically isolate the group',
          ],
        },
      },
      {
        id: 'l6-faultlines',
        front: 'Group diversity & Faultlines',
        back: 'Hypothetical dividing lines that split a group into homogeneous cliques when multiple demographic traits align (e.g., two young female coders vs. two senior male execs)—eroding trust and learning.',
      },
      {
        id: 'l6-group-decisions-pros-cons',
        front: 'Group Decision-Making: Pros vs. Cons',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Advantages',
              items: [
                'More complete info & knowledge',
                'Greater diversity of views',
                'Higher acceptance of the solution',
              ],
            },
            {
              heading: 'Disadvantages',
              items: [
                'Time-consuming (slow)',
                'Conformity pressures',
                'Dominated by vocal few',
                'Ambiguous responsibility',
              ],
            },
          ],
        },
      },
      {
        id: 'l6-groupthink',
        front: 'Groupthink: All 8 Classic Symptoms (Irving Janis)',
        back: {
          type: 'list',
          intro: 'When harmony pressure suppresses critical appraisal of minority views:',
          columns: 2,
          items: [
            '1. Illusion of invulnerability',
            '2. Collective rationalization',
            '3. Belief in group morality',
            '4. Stereotyping outsiders',
            '5. Direct pressure on dissenters',
            '6. Self-censorship (staying silent)',
            '7. Illusion of unanimity',
            '8. Self-appointed Mindguards',
          ],
        },
      },
      {
        id: 'l6-prevent-groupthink',
        front: 'Eight strategies to prevent Groupthink',
        back: {
          type: 'list',
          intro: 'Structural safeguards to protect critical thinking in teams:',
          columns: 2,
          items: [
            '1. Welcome open dissent',
            '2. Appoint a Devil’s Advocate',
            '3. Form diverse teams',
            '4. Use Nominal Group Technique',
            '5. Gather anonymous feedback',
            '6. Independent pre-meeting prep',
            '7. Small breakout subgroups',
            '8. Schedule reflection time',
          ],
        },
      },
      {
        id: 'l6-groupshift',
        front: 'Groupshift (Group Polarization)',
        back: {
          type: 'list',
          intro: 'When discussion amplifies members’ initial leanings toward a more extreme position (recklessly risky or ultra-cautious). Driven by:',
          columns: 2,
          items: [
            'Diffusion of responsibility',
            'Social comparison (looking bold)',
            'High group cohesiveness',
            'Persuasive shared arguments',
          ],
        },
      },
      {
        id: 'l6-decision-techniques',
        front: 'Interacting vs. Brainstorming vs. Nominal Group (NGT)',
        back: {
          type: 'list',
          intro: 'Comparing three group ideation and decision techniques:',
          items: [
            { label: 'Interacting groups', text: 'face-to-face discussion; high conformity & groupthink risk' },
            { label: 'Brainstorming', text: 'generates ideas verbally, but suffers "production blocking" (talking blocks thinking)' },
            { label: 'Nominal Group (NGT)', text: 'silent independent writing → round-robin sharing → private ranking (highest quality)' },
          ],
        },
      },
    ],
  },
  {
    id: 'lesson-7',
    lessonNumber: '07',
    title: 'Understanding Work Teams',
    subtitle: 'Groups vs. teams, synergy, team types, multiteam systems, Exhibit 10-3 & Project Aristotle',
    color: {
      bg: '#224D52',       // Matte Deep Charcoal Teal
      fg: '#F7F6F2',
      muted: '#B5D2D6',
      chipBg: '#2E686E',
    },
    cards: [
      {
        id: 'l7-group-vs-team',
        front: 'Work Group vs. Work Team (4 Diagnostic Criteria)',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Work Group',
              items: [
                'Goal: Share information',
                'Synergy: Neutral (sometimes negative)',
                'Accountability: Individual only',
                'Skills: Random & varied',
              ],
            },
            {
              heading: 'Work Team',
              items: [
                'Goal: Collective performance',
                'Synergy: Positive',
                'Accountability: Individual & mutual',
                'Skills: Complementary',
              ],
            },
          ],
        },
      },
      {
        id: 'l7-synergy',
        front: 'Positive synergy',
        back: {
          type: 'formula',
          expression: 'Team Collective Output  >  Σ Individual Inputs',
          text: 'Through coordinated, symbiotic effort and shared leadership, a work team generates performance greater than the sum of its individual inputs.',
        },
      },
      {
        id: 'l7-four-team-types',
        front: 'Four Types of Work Teams Overview',
        back: {
          type: 'list',
          intro: 'Organizations deploy four primary team designs:',
          columns: 2,
          items: [
            { label: 'Problem-solving', text: '5–10 dept peers; recommend fixes' },
            { label: 'Self-managed', text: '10–15 autonomous; no boss' },
            { label: 'Cross-functional', text: 'same level across different depts' },
            { label: 'Virtual', text: 'dispersed members linked digitally' },
          ],
        },
      },
      {
        id: 'l7-problem-solving',
        front: 'Problem-solving teams vs. Self-managed teams',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Problem-Solving (5–10)',
              items: ['Same department; meet to suggest quality/efficiency fixes, but rarely have authority to implement them unilaterally.'],
            },
            {
              heading: 'Self-Managed (10–15)',
              items: ['Fully autonomous; schedule work, assign tasks, solve problems, and evaluate peers without a supervisor.'],
            },
          ],
        },
      },
      {
        id: 'l7-cross-functional',
        front: 'Cross-functional teams',
        back: 'Employees from roughly the same hierarchical level across different specialties (R&D, Design, Marketing, Finance) brought together for complex projects. High innovation power, but slow early trust due to different "response saliences."',
      },
      {
        id: 'l7-virtual-teams',
        front: 'Virtual teams & 3 Management Rules',
        back: {
          type: 'list',
          intro: 'Digital teams share unique technical info better, but share less overall:',
          items: [
            { label: 'Establish trust early', text: 'one-on-one rapport before intense task pressure' },
            { label: 'Monitor progress closely', text: 'ensure no member becomes invisible or isolated' },
            { label: 'Publicize team wins', text: 'keep virtual achievements visible across the company' },
          ],
        },
      },
      {
        id: 'l7-multiteam',
        front: 'Multiteam systems & Boundary spanners',
        back: 'A "team of teams"—two or more interdependent teams pursuing a superordinate goal (e.g., emergency trauma response). Succeeds when dedicated "boundary spanners" coordinate across subteams to cut communication overload.',
      },
      {
        id: 'l7-context-pillar',
        front: 'Team Effectiveness (Exhibit 10-3): Context Pillar',
        back: {
          type: 'list',
          intro: 'Four organizational support conditions required for high-performing teams:',
          columns: 2,
          items: [
            { label: 'Adequate resources', text: 'tools, funding, info & staffing' },
            { label: 'Leadership & structure', text: 'role clarity & shared leadership' },
            { label: 'Climate of trust', text: 'reduces need for constant policing' },
            { label: 'Hybrid rewards', text: 'group rewards + individual metrics' },
          ],
        },
      },
      {
        id: 'l7-composition-pillar',
        front: 'Team Effectiveness (Exhibit 10-3): Composition Pillar',
        back: {
          type: 'list',
          intro: 'Six staffing factors determining how teams should be assembled:',
          columns: 2,
          items: [
            { label: 'Abilities', text: 'technical & problem-solving' },
            { label: 'Personality', text: 'high C & O; minimum A' },
            { label: 'Role allocation', text: 'put best people in core roles' },
            { label: 'Diversity', text: 'avoid faultlines' },
            { label: 'Small size', text: 'ideally 5–9 members' },
            { label: 'Member preference', text: 'select people who like teamwork' },
          ],
        },
      },
      {
        id: 'l7-emotional-contagion',
        front: 'Emotional contagion (Why "One Bad Apple" ruins a team)',
        back: 'Even one member with very low Agreeableness can trigger "emotional contagion"—spreading hostility, distrust, and negative moods across teammates and dragging down the entire team’s performance.',
      },
      {
        id: 'l7-process-pillar',
        front: 'Team Effectiveness (Exhibit 10-3): Process Pillar',
        back: {
          type: 'list',
          intro: 'Six internal team process variables that generate positive synergy:',
          columns: 2,
          items: [
            { label: 'Common purpose', text: 'plus reflexivity (adapting plans)' },
            { label: 'Specific goals', text: 'measurable SMART targets' },
            { label: 'Team efficacy', text: 'shared belief "we can succeed"' },
            { label: 'Mental models', text: 'aligned map of how work is done' },
            { label: 'Conflict levels', text: 'moderate task, zero relationship' },
            { label: 'Accountability', text: 'prevents social loafing' },
          ],
        },
      },
      {
        id: 'l7-mental-models',
        front: 'Shared mental models & Reflexivity',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Shared Mental Models',
              items: ['Aligned knowledge of HOW the team operates and who does what—prevents fighting over methods.'],
            },
            {
              heading: 'Reflexivity',
              items: ['A team’s ability to reflect on and adapt its master plan when external conditions shift.'],
            },
          ],
        },
      },
      {
        id: 'l7-conflict-types',
        front: 'Task conflict vs. Relationship conflict',
        back: {
          type: 'compare',
          columns: [
            {
              heading: 'Task Conflict',
              items: ['Disagreements over work content and methods; moderate levels early on boost creativity and prevent groupthink.'],
            },
            {
              heading: 'Relationship Conflict',
              items: ['Interpersonal tension, ego clashes, and animosity; almost always dysfunctional and exhausting.'],
            },
          ],
        },
      },
      {
        id: 'l7-project-aristotle',
        front: 'Google Project Aristotle (5 Ranked Factors)',
        back: {
          type: 'steps',
          intro: 'After studying 180 teams, Google found "how a team interacts" beats "who is on it":',
          items: [
            { label: 'Psychological Safety', text: '#1 most vital — safe to take risks, ask questions & admit mistakes' },
            { label: 'Dependability', text: 'teammates reliably deliver high-quality work on time' },
            { label: 'Structure & Clarity', text: 'clear roles, execution plans & goals' },
            { label: 'Meaning of Work', text: 'the work is personally meaningful to each member' },
            { label: 'Impact of Work', text: 'members believe their work creates real change' },
          ],
        },
      },
      {
        id: 'l7-team-players',
        front: 'Turning individuals into team players',
        back: {
          type: 'list',
          intro: 'Three HR levers for instilling teamwork in individualistic hires:',
          items: [
            { label: 'Selection', text: 'screen candidates for openness, empathy, self-monitoring & collaborative skills' },
            { label: 'Training', text: 'run workshops on communication, negotiation & conflict resolution' },
            { label: 'Rewards', text: 'reward cooperative mentorship (note: trust takes time to rebuild after competitive pay)' },
          ],
        },
      },
      {
        id: 'l7-beware-tests',
        front: 'Three "Beware" tests before forming a team',
        back: {
          type: 'list',
          intro: 'Teams cost time and meetings—only form a team when all three tests pass:',
          items: [
            { label: '1. Complexity test', text: 'can the work be done better by more than one person?' },
            { label: '2. Common purpose test', text: 'does the work create a common purpose greater than aggregate individual goals?' },
            { label: '3. Interdependence test', text: 'do the tasks genuinely depend on one another (like soccer, not a swim relay)?' },
          ],
        },
      },
    ],
  },
];

// Build flat deck sequence across all 7 sections
export function buildFlatDeck() {
  const deck = [];
  SECTIONS.forEach((section, sectionIdx) => {
    section.cards.forEach((card, cardInSectionIdx) => {
      deck.push({
        id: card.id,
        type: 'card',
        sectionId: section.id,
        sectionIdx,
        lessonNumber: section.lessonNumber,
        sectionTitle: section.title,
        color: section.color,
        cardNumberInSection: cardInSectionIdx + 1,
        sectionTotal: section.cards.length,
        front: card.front,
        back: card.back,
      });
    });
  });
  return deck;
}

export const FLAT_DECK = buildFlatDeck();
