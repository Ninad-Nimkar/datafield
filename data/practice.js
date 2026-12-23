const orders = `id,day,quarter,channel,customer_id,revenue,cost,product
1,2025-01-01,Q1,Web,25,108,71,Lamp
2,2025-01-01,Q1,Retail,6,99,62,Lamp
3,2025-01-02,Q1,Partner,14,113,87,Desk
4,2025-01-03,Q1,Web,32,57,41,Desk
5,2025-01-04,Q1,Retail,37,149,112,Lamp
6,2025-01-04,Q1,Partner,32,153,102,Lamp
7,2025-01-05,Q1,Web,34,55,34,Desk
8,2025-01-06,Q1,Retail,47,171,125,Lamp
9,2025-01-07,Q1,Partner,53,116,77,Lamp
10,2025-01-07,Q1,Web,54,148,105,Desk
11,2025-01-08,Q1,Retail,22,77,46,Lamp
12,2025-01-09,Q1,Partner,58,72,57,Chair
13,2025-01-10,Q1,Web,52,103,75,Lamp
14,2025-01-10,Q1,Retail,3,66,55,Desk
15,2025-01-11,Q1,Partner,56,99,65,Chair
16,2025-01-12,Q1,Web,57,166,116,Desk
17,2025-01-13,Q1,Retail,23,123,96,Desk
18,2025-01-13,Q1,Partner,49,84,55,Chair
19,2025-01-14,Q1,Web,45,74,55,Desk
20,2025-01-15,Q1,Retail,54,141,112,Desk
21,2025-01-16,Q1,Partner,13,178,137,Desk
22,2025-01-16,Q1,Web,34,88,58,Desk
23,2025-01-17,Q1,Retail,52,180,122,Chair
24,2025-01-18,Q1,Partner,16,106,77,Lamp
25,2025-01-19,Q1,Web,15,125,81,Desk
26,2025-01-19,Q1,Retail,17,58,45,Desk
27,2025-01-20,Q1,Partner,12,126,94,Chair
28,2025-01-21,Q1,Web,11,151,91,Chair
29,2025-01-22,Q1,Retail,50,56,36,Lamp
30,2025-01-22,Q1,Partner,1,126,84,Desk
31,2025-01-23,Q1,Web,37,137,84,Desk
32,2025-01-24,Q1,Retail,27,109,72,Chair
33,2025-01-25,Q1,Partner,27,164,121,Lamp
34,2025-01-25,Q1,Web,46,67,43,Lamp
35,2025-01-26,Q1,Retail,43,58,34,Lamp
36,2025-01-27,Q1,Partner,52,142,96,Chair
37,2025-01-28,Q1,Web,39,174,107,Lamp
38,2025-01-28,Q1,Retail,59,98,61,Lamp
39,2025-01-29,Q1,Partner,43,137,101,Chair
40,2025-01-30,Q1,Web,23,80,51,Desk
41,2025-01-31,Q1,Retail,42,143,93,Desk
42,2025-01-31,Q1,Partner,57,103,65,Chair
43,2025-02-01,Q1,Web,12,58,46,Lamp
44,2025-02-02,Q1,Retail,29,136,101,Lamp
45,2025-02-03,Q1,Partner,39,71,47,Lamp
46,2025-02-03,Q1,Web,51,177,120,Lamp
47,2025-02-04,Q1,Retail,7,147,99,Chair
48,2025-02-05,Q1,Partner,9,165,129,Chair
49,2025-02-06,Q1,Web,47,162,111,Lamp
50,2025-02-06,Q1,Retail,26,170,130,Desk
51,2025-02-07,Q1,Partner,4,166,117,Lamp
52,2025-02-08,Q1,Web,8,62,44,Lamp
53,2025-02-09,Q1,Retail,46,104,65,Chair
54,2025-02-09,Q1,Partner,24,55,50,Desk
55,2025-02-10,Q1,Web,33,73,56,Chair
56,2025-02-11,Q1,Retail,15,101,79,Desk
57,2025-02-12,Q1,Partner,42,148,113,Lamp
58,2025-02-12,Q1,Web,40,51,32,Desk
59,2025-02-13,Q1,Retail,60,70,50,Desk
60,2025-02-14,Q1,Partner,19,107,87,Lamp
61,2025-02-15,Q1,Web,52,157,103,Chair
62,2025-02-15,Q1,Retail,20,132,101,Chair
63,2025-02-16,Q1,Partner,42,141,101,Lamp
64,2025-02-17,Q1,Web,24,100,70,Desk
65,2025-02-18,Q1,Retail,19,129,89,Desk
66,2025-02-18,Q1,Partner,60,148,113,Chair
67,2025-02-19,Q1,Web,38,141,101,Desk
68,2025-02-20,Q1,Retail,32,159,110,Chair
69,2025-02-21,Q1,Partner,18,179,121,Lamp
70,2025-02-21,Q1,Web,47,67,49,Desk
71,2025-02-22,Q1,Retail,40,157,106,Desk
72,2025-02-23,Q1,Partner,52,124,87,Chair
73,2025-02-24,Q1,Web,57,118,75,Chair
74,2025-02-24,Q1,Retail,24,155,109,Lamp
75,2025-02-25,Q1,Partner,48,113,87,Desk
76,2025-02-26,Q1,Web,53,113,70,Chair
77,2025-02-27,Q1,Retail,32,100,73,Lamp
78,2025-02-27,Q1,Partner,6,78,58,Chair
79,2025-02-28,Q1,Web,28,93,68,Lamp
80,2025-03-01,Q1,Retail,40,85,51,Lamp
81,2025-03-02,Q1,Partner,7,117,76,Desk
82,2025-03-03,Q1,Web,60,167,108,Chair
83,2025-03-03,Q1,Retail,39,73,47,Desk
84,2025-03-04,Q1,Partner,51,66,48,Lamp
85,2025-03-05,Q1,Web,42,71,40,Desk
86,2025-03-06,Q1,Retail,47,69,47,Lamp
87,2025-03-06,Q1,Partner,19,131,91,Chair
88,2025-03-07,Q1,Web,5,141,92,Chair
89,2025-03-08,Q1,Retail,23,79,66,Desk
90,2025-03-09,Q1,Partner,17,90,60,Desk
91,2025-03-09,Q1,Web,47,88,60,Lamp
92,2025-03-10,Q1,Retail,15,75,61,Lamp
93,2025-03-11,Q1,Partner,22,125,85,Chair
94,2025-03-12,Q1,Web,4,100,58,Lamp
95,2025-03-12,Q1,Retail,36,95,63,Chair
96,2025-03-13,Q1,Partner,57,133,95,Lamp
97,2025-03-14,Q1,Web,8,178,121,Chair
98,2025-03-15,Q1,Retail,60,71,45,Chair
99,2025-03-15,Q1,Partner,21,83,57,Lamp
100,2025-03-16,Q1,Web,11,154,95,Lamp
101,2025-03-17,Q1,Retail,45,162,108,Desk
102,2025-03-18,Q1,Partner,53,123,92,Desk
103,2025-03-18,Q1,Web,46,145,102,Desk
104,2025-03-19,Q1,Retail,12,143,109,Desk
105,2025-03-20,Q1,Partner,54,118,90,Lamp
106,2025-03-21,Q1,Web,41,120,83,Chair
107,2025-03-21,Q1,Retail,37,124,85,Chair
108,2025-03-22,Q1,Partner,53,150,102,Desk
109,2025-03-23,Q1,Web,19,171,104,Desk
110,2025-03-24,Q1,Retail,56,58,33,Desk
111,2025-03-24,Q1,Partner,23,179,128,Desk
112,2025-03-25,Q1,Web,10,57,46,Chair
113,2025-03-26,Q1,Retail,53,53,30,Lamp
114,2025-03-27,Q1,Partner,9,164,126,Desk
115,2025-03-27,Q1,Web,33,77,51,Lamp
116,2025-03-28,Q1,Retail,7,144,105,Desk
117,2025-03-29,Q1,Partner,54,76,60,Lamp
118,2025-03-30,Q1,Web,24,110,77,Chair
119,2025-03-30,Q1,Retail,49,138,100,Desk
120,2025-03-31,Q1,Partner,43,145,114,Lamp
121,2025-04-01,Q2,Web,21,116,121,Lamp
122,2025-04-02,Q2,Retail,33,58,39,Desk
123,2025-04-02,Q2,Partner,31,173,126,Chair
124,2025-04-03,Q2,Web,9,124,118,Chair
125,2025-04-04,Q2,Retail,51,118,75,Desk
126,2025-04-05,Q2,Partner,44,123,97,Desk
127,2025-04-05,Q2,Web,19,196,187,Desk
128,2025-04-06,Q2,Retail,43,177,131,Chair
129,2025-04-07,Q2,Partner,58,72,57,Chair
130,2025-04-08,Q2,Web,9,192,184,Chair
131,2025-04-08,Q2,Retail,46,77,56,Chair
132,2025-04-09,Q2,Partner,31,166,121,Chair
133,2025-04-10,Q2,Web,35,178,167,Chair
134,2025-04-11,Q2,Retail,33,94,62,Lamp
135,2025-04-11,Q2,Partner,51,72,59,Chair
136,2025-04-12,Q2,Web,10,159,149,Chair
137,2025-04-13,Q2,Retail,57,152,107,Lamp
138,2025-04-14,Q2,Partner,3,79,47,Desk
139,2025-04-14,Q2,Web,21,134,129,Lamp
140,2025-04-15,Q2,Retail,48,51,27,Lamp
141,2025-04-16,Q2,Partner,20,127,101,Lamp
142,2025-04-17,Q2,Web,22,91,83,Desk
143,2025-04-17,Q2,Retail,16,73,56,Lamp
144,2025-04-18,Q2,Partner,33,74,59,Lamp
145,2025-04-19,Q2,Web,58,203,198,Lamp
146,2025-04-20,Q2,Retail,10,158,120,Lamp
147,2025-04-20,Q2,Partner,60,87,64,Chair
148,2025-04-21,Q2,Web,17,191,174,Desk
149,2025-04-22,Q2,Retail,19,100,62,Lamp
150,2025-04-23,Q2,Partner,45,174,125,Lamp
151,2025-04-23,Q2,Web,26,137,123,Chair
152,2025-04-24,Q2,Retail,20,129,91,Chair
153,2025-04-25,Q2,Partner,2,120,95,Desk
154,2025-04-26,Q2,Web,13,133,124,Lamp
155,2025-04-26,Q2,Retail,46,176,121,Desk
156,2025-04-27,Q2,Partner,59,111,90,Lamp
157,2025-04-28,Q2,Web,58,191,184,Chair
158,2025-04-29,Q2,Retail,56,177,131,Chair
159,2025-04-29,Q2,Partner,9,143,112,Chair
160,2025-04-30,Q2,Web,7,122,122,Lamp
161,2025-05-01,Q2,Retail,11,136,107,Chair
162,2025-05-02,Q2,Partner,28,111,77,Chair
163,2025-05-03,Q2,Web,45,131,126,Lamp
164,2025-05-03,Q2,Retail,29,118,77,Desk
165,2025-05-04,Q2,Partner,47,86,59,Chair
166,2025-05-05,Q2,Web,59,181,164,Desk
167,2025-05-06,Q2,Retail,50,152,110,Desk
168,2025-05-06,Q2,Partner,25,80,51,Chair
169,2025-05-07,Q2,Web,39,194,189,Lamp
170,2025-05-08,Q2,Retail,36,174,125,Chair
171,2025-05-09,Q2,Partner,49,101,63,Lamp
172,2025-05-09,Q2,Web,24,208,200,Chair
173,2025-05-10,Q2,Retail,7,173,133,Chair
174,2025-05-11,Q2,Partner,4,94,61,Desk
175,2025-05-12,Q2,Web,36,150,136,Lamp
176,2025-05-12,Q2,Retail,41,100,69,Lamp
177,2025-05-13,Q2,Partner,23,65,47,Desk
178,2025-05-14,Q2,Web,39,160,159,Lamp
179,2025-05-15,Q2,Retail,41,175,124,Lamp
180,2025-05-15,Q2,Partner,38,172,128,Lamp
181,2025-05-16,Q2,Web,50,94,96,Chair
182,2025-05-17,Q2,Retail,34,152,113,Desk
183,2025-05-18,Q2,Partner,37,90,58,Chair
184,2025-05-18,Q2,Web,59,210,197,Desk
185,2025-05-19,Q2,Retail,35,125,98,Desk
186,2025-05-20,Q2,Partner,36,79,61,Lamp
187,2025-05-21,Q2,Web,48,156,145,Desk
188,2025-05-21,Q2,Retail,4,140,107,Chair
189,2025-05-22,Q2,Partner,18,152,118,Lamp
190,2025-05-23,Q2,Web,54,143,144,Chair
191,2025-05-24,Q2,Retail,19,170,126,Chair
192,2025-05-24,Q2,Partner,36,98,76,Lamp
193,2025-05-25,Q2,Web,55,96,102,Desk
194,2025-05-26,Q2,Retail,26,67,43,Lamp
195,2025-05-27,Q2,Partner,12,81,53,Chair
196,2025-05-27,Q2,Web,37,204,196,Lamp
197,2025-05-28,Q2,Retail,16,99,75,Desk
198,2025-05-29,Q2,Partner,23,57,47,Desk
199,2025-05-30,Q2,Web,34,110,112,Desk
200,2025-05-30,Q2,Retail,7,60,51,Desk
201,2025-05-31,Q2,Partner,22,144,102,Lamp
202,2025-06-01,Q2,Web,56,106,98,Desk
203,2025-06-02,Q2,Retail,29,158,122,Lamp
204,2025-06-02,Q2,Partner,23,83,50,Lamp
205,2025-06-03,Q2,Web,58,179,176,Desk
206,2025-06-04,Q2,Retail,8,158,123,Desk
207,2025-06-05,Q2,Partner,27,170,132,Lamp
208,2025-06-05,Q2,Web,16,98,89,Desk
209,2025-06-06,Q2,Retail,39,101,71,Chair
210,2025-06-07,Q2,Partner,34,88,59,Lamp
211,2025-06-08,Q2,Web,6,165,159,Lamp
212,2025-06-08,Q2,Retail,36,179,129,Desk
213,2025-06-09,Q2,Partner,15,126,85,Desk
214,2025-06-10,Q2,Web,7,83,88,Lamp
215,2025-06-11,Q2,Retail,55,106,68,Lamp
216,2025-06-11,Q2,Partner,19,87,68,Chair
217,2025-06-12,Q2,Web,29,179,164,Chair
218,2025-06-13,Q2,Retail,25,123,81,Desk
219,2025-06-14,Q2,Partner,22,177,130,Desk
220,2025-06-14,Q2,Web,58,139,132,Lamp
221,2025-06-15,Q2,Retail,36,76,45,Chair
222,2025-06-16,Q2,Partner,46,142,112,Desk
223,2025-06-17,Q2,Web,45,83,78,Desk
224,2025-06-17,Q2,Retail,41,60,53,Lamp
225,2025-06-18,Q2,Partner,32,66,55,Lamp
226,2025-06-19,Q2,Web,4,208,190,Chair
227,2025-06-20,Q2,Retail,9,75,54,Lamp
228,2025-06-20,Q2,Partner,52,142,103,Chair
229,2025-06-21,Q2,Web,16,171,156,Chair
230,2025-06-22,Q2,Retail,16,98,77,Desk
231,2025-06-23,Q2,Partner,59,75,64,Desk
232,2025-06-23,Q2,Web,2,87,80,Lamp
233,2025-06-24,Q2,Retail,10,154,111,Chair
234,2025-06-25,Q2,Partner,4,118,82,Desk
235,2025-06-26,Q2,Web,25,171,170,Chair
236,2025-06-26,Q2,Retail,21,91,75,Chair
237,2025-06-27,Q2,Partner,2,127,86,Chair
238,2025-06-28,Q2,Web,34,149,133,Lamp
239,2025-06-29,Q2,Retail,10,125,97,Desk
240,2025-06-30,Q2,Partner,9,103,64,Chair`;
const customers = `id,region
1,West
2,East
3,South
4,North
5,West
6,East
7,South
8,North
9,West
10,East
11,South
12,North
13,West
14,East
15,South
16,North
17,West
18,East
19,South
20,North
21,West
22,East
23,South
24,North
25,West
26,East
27,South
28,North
29,West
30,East
31,South
32,North
33,West
34,East
35,South
36,North
37,West
38,East
39,South
40,North
41,West
42,East
43,South
44,North
45,West
46,East
47,South
48,North
49,West
50,East
51,South
52,North
53,West
54,East
55,South
56,North
57,West
58,East
59,South
60,North`;
const notebook = {
  "cells": [
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "# Datafield / Store analysis\n",
        "Run cells in order. Edit the code and rerun to explore. Requires pandas."
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "import pandas as pd\n",
        "from io import StringIO\n",
        "df=pd.read_csv(StringIO('id,day,quarter,channel,customer_id,revenue,cost,product\\n1,2025-01-01,Q1,Web,25,108,71,Lamp\\n2,2025-01-01,Q1,Retail,6,99,62,Lamp\\n3,2025-01-02,Q1,Partner,14,113,87,Desk\\n4,2025-01-03,Q1,Web,32,57,41,Desk\\n5,2025-01-04,Q1,Retail,37,149,112,Lamp\\n6,2025-01-04,Q1,Partner,32,153,102,Lamp\\n7,2025-01-05,Q1,Web,34,55,34,Desk\\n8,2025-01-06,Q1,Retail,47,171,125,Lamp\\n9,2025-01-07,Q1,Partner,53,116,77,Lamp\\n10,2025-01-07,Q1,Web,54,148,105,Desk\\n11,2025-01-08,Q1,Retail,22,77,46,Lamp\\n12,2025-01-09,Q1,Partner,58,72,57,Chair\\n13,2025-01-10,Q1,Web,52,103,75,Lamp\\n14,2025-01-10,Q1,Retail,3,66,55,Desk\\n15,2025-01-11,Q1,Partner,56,99,65,Chair\\n16,2025-01-12,Q1,Web,57,166,116,Desk\\n17,2025-01-13,Q1,Retail,23,123,96,Desk\\n18,2025-01-13,Q1,Partner,49,84,55,Chair\\n19,2025-01-14,Q1,Web,45,74,55,Desk\\n20,2025-01-15,Q1,Retail,54,141,112,Desk\\n21,2025-01-16,Q1,Partner,13,178,137,Desk\\n22,2025-01-16,Q1,Web,34,88,58,Desk\\n23,2025-01-17,Q1,Retail,52,180,122,Chair\\n24,2025-01-18,Q1,Partner,16,106,77,Lamp\\n25,2025-01-19,Q1,Web,15,125,81,Desk\\n26,2025-01-19,Q1,Retail,17,58,45,Desk\\n27,2025-01-20,Q1,Partner,12,126,94,Chair\\n28,2025-01-21,Q1,Web,11,151,91,Chair\\n29,2025-01-22,Q1,Retail,50,56,36,Lamp\\n30,2025-01-22,Q1,Partner,1,126,84,Desk\\n31,2025-01-23,Q1,Web,37,137,84,Desk\\n32,2025-01-24,Q1,Retail,27,109,72,Chair\\n33,2025-01-25,Q1,Partner,27,164,121,Lamp\\n34,2025-01-25,Q1,Web,46,67,43,Lamp\\n35,2025-01-26,Q1,Retail,43,58,34,Lamp\\n36,2025-01-27,Q1,Partner,52,142,96,Chair\\n37,2025-01-28,Q1,Web,39,174,107,Lamp\\n38,2025-01-28,Q1,Retail,59,98,61,Lamp\\n39,2025-01-29,Q1,Partner,43,137,101,Chair\\n40,2025-01-30,Q1,Web,23,80,51,Desk\\n41,2025-01-31,Q1,Retail,42,143,93,Desk\\n42,2025-01-31,Q1,Partner,57,103,65,Chair\\n43,2025-02-01,Q1,Web,12,58,46,Lamp\\n44,2025-02-02,Q1,Retail,29,136,101,Lamp\\n45,2025-02-03,Q1,Partner,39,71,47,Lamp\\n46,2025-02-03,Q1,Web,51,177,120,Lamp\\n47,2025-02-04,Q1,Retail,7,147,99,Chair\\n48,2025-02-05,Q1,Partner,9,165,129,Chair\\n49,2025-02-06,Q1,Web,47,162,111,Lamp\\n50,2025-02-06,Q1,Retail,26,170,130,Desk\\n51,2025-02-07,Q1,Partner,4,166,117,Lamp\\n52,2025-02-08,Q1,Web,8,62,44,Lamp\\n53,2025-02-09,Q1,Retail,46,104,65,Chair\\n54,2025-02-09,Q1,Partner,24,55,50,Desk\\n55,2025-02-10,Q1,Web,33,73,56,Chair\\n56,2025-02-11,Q1,Retail,15,101,79,Desk\\n57,2025-02-12,Q1,Partner,42,148,113,Lamp\\n58,2025-02-12,Q1,Web,40,51,32,Desk\\n59,2025-02-13,Q1,Retail,60,70,50,Desk\\n60,2025-02-14,Q1,Partner,19,107,87,Lamp\\n61,2025-02-15,Q1,Web,52,157,103,Chair\\n62,2025-02-15,Q1,Retail,20,132,101,Chair\\n63,2025-02-16,Q1,Partner,42,141,101,Lamp\\n64,2025-02-17,Q1,Web,24,100,70,Desk\\n65,2025-02-18,Q1,Retail,19,129,89,Desk\\n66,2025-02-18,Q1,Partner,60,148,113,Chair\\n67,2025-02-19,Q1,Web,38,141,101,Desk\\n68,2025-02-20,Q1,Retail,32,159,110,Chair\\n69,2025-02-21,Q1,Partner,18,179,121,Lamp\\n70,2025-02-21,Q1,Web,47,67,49,Desk\\n71,2025-02-22,Q1,Retail,40,157,106,Desk\\n72,2025-02-23,Q1,Partner,52,124,87,Chair\\n73,2025-02-24,Q1,Web,57,118,75,Chair\\n74,2025-02-24,Q1,Retail,24,155,109,Lamp\\n75,2025-02-25,Q1,Partner,48,113,87,Desk\\n76,2025-02-26,Q1,Web,53,113,70,Chair\\n77,2025-02-27,Q1,Retail,32,100,73,Lamp\\n78,2025-02-27,Q1,Partner,6,78,58,Chair\\n79,2025-02-28,Q1,Web,28,93,68,Lamp\\n80,2025-03-01,Q1,Retail,40,85,51,Lamp\\n81,2025-03-02,Q1,Partner,7,117,76,Desk\\n82,2025-03-03,Q1,Web,60,167,108,Chair\\n83,2025-03-03,Q1,Retail,39,73,47,Desk\\n84,2025-03-04,Q1,Partner,51,66,48,Lamp\\n85,2025-03-05,Q1,Web,42,71,40,Desk\\n86,2025-03-06,Q1,Retail,47,69,47,Lamp\\n87,2025-03-06,Q1,Partner,19,131,91,Chair\\n88,2025-03-07,Q1,Web,5,141,92,Chair\\n89,2025-03-08,Q1,Retail,23,79,66,Desk\\n90,2025-03-09,Q1,Partner,17,90,60,Desk\\n91,2025-03-09,Q1,Web,47,88,60,Lamp\\n92,2025-03-10,Q1,Retail,15,75,61,Lamp\\n93,2025-03-11,Q1,Partner,22,125,85,Chair\\n94,2025-03-12,Q1,Web,4,100,58,Lamp\\n95,2025-03-12,Q1,Retail,36,95,63,Chair\\n96,2025-03-13,Q1,Partner,57,133,95,Lamp\\n97,2025-03-14,Q1,Web,8,178,121,Chair\\n98,2025-03-15,Q1,Retail,60,71,45,Chair\\n99,2025-03-15,Q1,Partner,21,83,57,Lamp\\n100,2025-03-16,Q1,Web,11,154,95,Lamp\\n101,2025-03-17,Q1,Retail,45,162,108,Desk\\n102,2025-03-18,Q1,Partner,53,123,92,Desk\\n103,2025-03-18,Q1,Web,46,145,102,Desk\\n104,2025-03-19,Q1,Retail,12,143,109,Desk\\n105,2025-03-20,Q1,Partner,54,118,90,Lamp\\n106,2025-03-21,Q1,Web,41,120,83,Chair\\n107,2025-03-21,Q1,Retail,37,124,85,Chair\\n108,2025-03-22,Q1,Partner,53,150,102,Desk\\n109,2025-03-23,Q1,Web,19,171,104,Desk\\n110,2025-03-24,Q1,Retail,56,58,33,Desk\\n111,2025-03-24,Q1,Partner,23,179,128,Desk\\n112,2025-03-25,Q1,Web,10,57,46,Chair\\n113,2025-03-26,Q1,Retail,53,53,30,Lamp\\n114,2025-03-27,Q1,Partner,9,164,126,Desk\\n115,2025-03-27,Q1,Web,33,77,51,Lamp\\n116,2025-03-28,Q1,Retail,7,144,105,Desk\\n117,2025-03-29,Q1,Partner,54,76,60,Lamp\\n118,2025-03-30,Q1,Web,24,110,77,Chair\\n119,2025-03-30,Q1,Retail,49,138,100,Desk\\n120,2025-03-31,Q1,Partner,43,145,114,Lamp\\n121,2025-04-01,Q2,Web,21,116,121,Lamp\\n122,2025-04-02,Q2,Retail,33,58,39,Desk\\n123,2025-04-02,Q2,Partner,31,173,126,Chair\\n124,2025-04-03,Q2,Web,9,124,118,Chair\\n125,2025-04-04,Q2,Retail,51,118,75,Desk\\n126,2025-04-05,Q2,Partner,44,123,97,Desk\\n127,2025-04-05,Q2,Web,19,196,187,Desk\\n128,2025-04-06,Q2,Retail,43,177,131,Chair\\n129,2025-04-07,Q2,Partner,58,72,57,Chair\\n130,2025-04-08,Q2,Web,9,192,184,Chair\\n131,2025-04-08,Q2,Retail,46,77,56,Chair\\n132,2025-04-09,Q2,Partner,31,166,121,Chair\\n133,2025-04-10,Q2,Web,35,178,167,Chair\\n134,2025-04-11,Q2,Retail,33,94,62,Lamp\\n135,2025-04-11,Q2,Partner,51,72,59,Chair\\n136,2025-04-12,Q2,Web,10,159,149,Chair\\n137,2025-04-13,Q2,Retail,57,152,107,Lamp\\n138,2025-04-14,Q2,Partner,3,79,47,Desk\\n139,2025-04-14,Q2,Web,21,134,129,Lamp\\n140,2025-04-15,Q2,Retail,48,51,27,Lamp\\n141,2025-04-16,Q2,Partner,20,127,101,Lamp\\n142,2025-04-17,Q2,Web,22,91,83,Desk\\n143,2025-04-17,Q2,Retail,16,73,56,Lamp\\n144,2025-04-18,Q2,Partner,33,74,59,Lamp\\n145,2025-04-19,Q2,Web,58,203,198,Lamp\\n146,2025-04-20,Q2,Retail,10,158,120,Lamp\\n147,2025-04-20,Q2,Partner,60,87,64,Chair\\n148,2025-04-21,Q2,Web,17,191,174,Desk\\n149,2025-04-22,Q2,Retail,19,100,62,Lamp\\n150,2025-04-23,Q2,Partner,45,174,125,Lamp\\n151,2025-04-23,Q2,Web,26,137,123,Chair\\n152,2025-04-24,Q2,Retail,20,129,91,Chair\\n153,2025-04-25,Q2,Partner,2,120,95,Desk\\n154,2025-04-26,Q2,Web,13,133,124,Lamp\\n155,2025-04-26,Q2,Retail,46,176,121,Desk\\n156,2025-04-27,Q2,Partner,59,111,90,Lamp\\n157,2025-04-28,Q2,Web,58,191,184,Chair\\n158,2025-04-29,Q2,Retail,56,177,131,Chair\\n159,2025-04-29,Q2,Partner,9,143,112,Chair\\n160,2025-04-30,Q2,Web,7,122,122,Lamp\\n161,2025-05-01,Q2,Retail,11,136,107,Chair\\n162,2025-05-02,Q2,Partner,28,111,77,Chair\\n163,2025-05-03,Q2,Web,45,131,126,Lamp\\n164,2025-05-03,Q2,Retail,29,118,77,Desk\\n165,2025-05-04,Q2,Partner,47,86,59,Chair\\n166,2025-05-05,Q2,Web,59,181,164,Desk\\n167,2025-05-06,Q2,Retail,50,152,110,Desk\\n168,2025-05-06,Q2,Partner,25,80,51,Chair\\n169,2025-05-07,Q2,Web,39,194,189,Lamp\\n170,2025-05-08,Q2,Retail,36,174,125,Chair\\n171,2025-05-09,Q2,Partner,49,101,63,Lamp\\n172,2025-05-09,Q2,Web,24,208,200,Chair\\n173,2025-05-10,Q2,Retail,7,173,133,Chair\\n174,2025-05-11,Q2,Partner,4,94,61,Desk\\n175,2025-05-12,Q2,Web,36,150,136,Lamp\\n176,2025-05-12,Q2,Retail,41,100,69,Lamp\\n177,2025-05-13,Q2,Partner,23,65,47,Desk\\n178,2025-05-14,Q2,Web,39,160,159,Lamp\\n179,2025-05-15,Q2,Retail,41,175,124,Lamp\\n180,2025-05-15,Q2,Partner,38,172,128,Lamp\\n181,2025-05-16,Q2,Web,50,94,96,Chair\\n182,2025-05-17,Q2,Retail,34,152,113,Desk\\n183,2025-05-18,Q2,Partner,37,90,58,Chair\\n184,2025-05-18,Q2,Web,59,210,197,Desk\\n185,2025-05-19,Q2,Retail,35,125,98,Desk\\n186,2025-05-20,Q2,Partner,36,79,61,Lamp\\n187,2025-05-21,Q2,Web,48,156,145,Desk\\n188,2025-05-21,Q2,Retail,4,140,107,Chair\\n189,2025-05-22,Q2,Partner,18,152,118,Lamp\\n190,2025-05-23,Q2,Web,54,143,144,Chair\\n191,2025-05-24,Q2,Retail,19,170,126,Chair\\n192,2025-05-24,Q2,Partner,36,98,76,Lamp\\n193,2025-05-25,Q2,Web,55,96,102,Desk\\n194,2025-05-26,Q2,Retail,26,67,43,Lamp\\n195,2025-05-27,Q2,Partner,12,81,53,Chair\\n196,2025-05-27,Q2,Web,37,204,196,Lamp\\n197,2025-05-28,Q2,Retail,16,99,75,Desk\\n198,2025-05-29,Q2,Partner,23,57,47,Desk\\n199,2025-05-30,Q2,Web,34,110,112,Desk\\n200,2025-05-30,Q2,Retail,7,60,51,Desk\\n201,2025-05-31,Q2,Partner,22,144,102,Lamp\\n202,2025-06-01,Q2,Web,56,106,98,Desk\\n203,2025-06-02,Q2,Retail,29,158,122,Lamp\\n204,2025-06-02,Q2,Partner,23,83,50,Lamp\\n205,2025-06-03,Q2,Web,58,179,176,Desk\\n206,2025-06-04,Q2,Retail,8,158,123,Desk\\n207,2025-06-05,Q2,Partner,27,170,132,Lamp\\n208,2025-06-05,Q2,Web,16,98,89,Desk\\n209,2025-06-06,Q2,Retail,39,101,71,Chair\\n210,2025-06-07,Q2,Partner,34,88,59,Lamp\\n211,2025-06-08,Q2,Web,6,165,159,Lamp\\n212,2025-06-08,Q2,Retail,36,179,129,Desk\\n213,2025-06-09,Q2,Partner,15,126,85,Desk\\n214,2025-06-10,Q2,Web,7,83,88,Lamp\\n215,2025-06-11,Q2,Retail,55,106,68,Lamp\\n216,2025-06-11,Q2,Partner,19,87,68,Chair\\n217,2025-06-12,Q2,Web,29,179,164,Chair\\n218,2025-06-13,Q2,Retail,25,123,81,Desk\\n219,2025-06-14,Q2,Partner,22,177,130,Desk\\n220,2025-06-14,Q2,Web,58,139,132,Lamp\\n221,2025-06-15,Q2,Retail,36,76,45,Chair\\n222,2025-06-16,Q2,Partner,46,142,112,Desk\\n223,2025-06-17,Q2,Web,45,83,78,Desk\\n224,2025-06-17,Q2,Retail,41,60,53,Lamp\\n225,2025-06-18,Q2,Partner,32,66,55,Lamp\\n226,2025-06-19,Q2,Web,4,208,190,Chair\\n227,2025-06-20,Q2,Retail,9,75,54,Lamp\\n228,2025-06-20,Q2,Partner,52,142,103,Chair\\n229,2025-06-21,Q2,Web,16,171,156,Chair\\n230,2025-06-22,Q2,Retail,16,98,77,Desk\\n231,2025-06-23,Q2,Partner,59,75,64,Desk\\n232,2025-06-23,Q2,Web,2,87,80,Lamp\\n233,2025-06-24,Q2,Retail,10,154,111,Chair\\n234,2025-06-25,Q2,Partner,4,118,82,Desk\\n235,2025-06-26,Q2,Web,25,171,170,Chair\\n236,2025-06-26,Q2,Retail,21,91,75,Chair\\n237,2025-06-27,Q2,Partner,2,127,86,Chair\\n238,2025-06-28,Q2,Web,34,149,133,Lamp\\n239,2025-06-29,Q2,Retail,10,125,97,Desk\\n240,2025-06-30,Q2,Partner,9,103,64,Chair'))\n",
        "customers=pd.read_csv(StringIO('id,region\\n1,West\\n2,East\\n3,South\\n4,North\\n5,West\\n6,East\\n7,South\\n8,North\\n9,West\\n10,East\\n11,South\\n12,North\\n13,West\\n14,East\\n15,South\\n16,North\\n17,West\\n18,East\\n19,South\\n20,North\\n21,West\\n22,East\\n23,South\\n24,North\\n25,West\\n26,East\\n27,South\\n28,North\\n29,West\\n30,East\\n31,South\\n32,North\\n33,West\\n34,East\\n35,South\\n36,North\\n37,West\\n38,East\\n39,South\\n40,North\\n41,West\\n42,East\\n43,South\\n44,North\\n45,West\\n46,East\\n47,South\\n48,North\\n49,West\\n50,East\\n51,South\\n52,North\\n53,West\\n54,East\\n55,South\\n56,North\\n57,West\\n58,East\\n59,South\\n60,North'))"
      ],
      "outputs": [],
      "execution_count": null
    },
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "## Load and inspect data\n",
        "Python stores values in variables. A list holds several values. A pandas DataFrame is a table with labeled columns. Download the practice notebook and run it in Jupyter with pandas installed. It includes the store data."
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "import pandas as pd\n",
        "\n",
        "print(df.shape)\n",
        "print(df.head(3))\n",
        "df.info()"
      ],
      "outputs": [],
      "execution_count": null
    },
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "## Filter and transform\n",
        "A comparison on a column creates a True or False value per row. Use .loc to keep matching rows and .copy() to work independently. Arithmetic between aligned columns runs row by row."
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "web = df.loc[df[\"channel\"] == \"Web\"].copy()\n",
        "web[\"profit\"] = web[\"revenue\"] - web[\"cost\"]\n",
        "print(web[\"profit\"].sum())"
      ],
      "outputs": [],
      "execution_count": null
    },
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "## Missing values and duplicates\n",
        "Use isna() to detect missing data. Check duplicates on the business key. Two customers can spend the same amount. Repeated revenue alone gives no reason to delete a row."
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "print(df.isna().sum())\n",
        "print(df[df.duplicated(\"id\", keep=False)])\n",
        "assert df[\"id\"].is_unique"
      ],
      "outputs": [],
      "execution_count": null
    },
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "## Group, merge and export\n",
        "Use named aggregations to document your output columns. Merge orders with customers on the customer key. Validate the relationship and check unmatched rows. Save a clean summary with index=False."
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "j = df.merge(customers, left_on=\"customer_id\", right_on=\"id\", how=\"left\", validate=\"many_to_one\", indicator=True)\n",
        "print(j[\"_merge\"].value_counts())\n",
        "s = j.groupby(\"region\", dropna=False).agg(sales=(\"revenue\",\"sum\"))\n",
        "s.reset_index().to_csv(\"regions.csv\", index=False)"
      ],
      "outputs": [],
      "execution_count": null
    },
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "## Exploration | Investigate outliers\n",
        "Compare median and mean by channel. Which group has the widest middle 50%? The 1.5 IQR rule flags unusual values for review, without removing them."
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "print(df.groupby(\"channel\").revenue.describe())\n",
        "lo, hi = df.revenue.quantile([.25,.75])\n",
        "iqr = hi - lo\n",
        "print(df.loc[~df.revenue.between(lo - 1.5*iqr, hi + 1.5*iqr)])"
      ],
      "outputs": [],
      "execution_count": null
    },
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "## Experiment | Estimate a difference in conversion\n",
        "Use the separate randomized example from the A/B lesson. Each user contributes one independent binary outcome. The normal approximation needs enough successes and failures in each arm. Try multiplying both sample sizes and success counts by four. How does interval width change?"
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "from math import sqrt\n",
        "na, nb = 1000, 1000\n",
        "a, b = 100/na, 120/nb\n",
        "se = sqrt(a*(1-a)/na + b*(1-b)/nb)\n",
        "print(\"Lift and approximate 95% limits in percentage points\")\n",
        "print([round(x*100,2) for x in [b-a, b-a-1.96*se, b-a+1.96*se]])"
      ],
      "outputs": [],
      "execution_count": null
    },
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "## Cohorts | Track repeat customers\n",
        "Treat first observed purchase as entry. A customer may have purchased before this dataset began. Missing future months are unknown. Compare retention after one month for January and February entrants."
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "activity = df.assign(month=pd.to_datetime(df.day).dt.month)\n",
        "activity[\"start\"] = activity.groupby(\"customer_id\").month.transform(\"min\")\n",
        "activity[\"age\"] = activity.month - activity.start\n",
        "counts = activity.groupby([\"start\",\"age\"]).customer_id.nunique().unstack()\n",
        "counts = counts.reindex(columns=range(6))\n",
        "for start in counts.index:\n",
        "    for age in range(7-start):\n",
        "        if pd.isna(counts.loc[start,age]):\n",
        "            counts.loc[start,age] = 0\n",
        "print(counts.div(counts[0],axis=0).round(2))"
      ],
      "outputs": [],
      "execution_count": null
    },
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "## Regression | Predict cost from order revenue\n",
        "Fit a simple least squares line on Q1. The slope is sample covariance divided by sample variance. Score Q2 without refitting. Which channel has the largest average residual? A positive residual means we underestimated cost."
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "train = df.loc[df.quarter==\"Q1\"]\n",
        "test = df.loc[df.quarter==\"Q2\"].copy()\n",
        "slope = train.revenue.cov(train.cost) / train.revenue.var()\n",
        "intercept = train.cost.mean() - slope*train.revenue.mean()\n",
        "test[\"error\"] = test.cost - (intercept + slope*test.revenue)\n",
        "print(\"Slope, intercept:\", slope, intercept)\n",
        "print(test.groupby(\"channel\").error.mean())\n",
        "print(\"MAE:\", test.error.abs().mean())"
      ],
      "outputs": [],
      "execution_count": null
    },
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "## Forecast | Compare two one-day-ahead forecasts\n",
        "Use the previous day and the previous seven-day mean to predict each day in June. Each prediction can use actual sales through the day before it. Check that shift(1) excludes today. Try a different window and evaluate on a fresh time period before adopting it."
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "daily = df.groupby(\"day\").revenue.sum().sort_index()\n",
        "prior = daily.shift(1)\n",
        "errors = pd.DataFrame({\"previous\": daily-prior, \"week\":daily-prior.rolling(7).mean()})\n",
        "print(errors.loc[\"2025-06-01\":].abs().mean())"
      ],
      "outputs": [],
      "execution_count": null
    },
    {
      "cell_type": "markdown",
      "metadata": {},
      "source": [
        "## Your project\n",
        "Group by quarter and channel. Calculate profit and margin. Reconcile totals and identify the largest profit decline."
      ]
    },
    {
      "cell_type": "code",
      "metadata": {},
      "source": [
        "summary = df.groupby([\"quarter\",\"channel\"])[[\"revenue\",\"cost\"]].sum()\n",
        "# Add your calculations here\n",
        "summary"
      ],
      "outputs": [],
      "execution_count": null
    }
  ],
  "metadata": {
    "kernelspec": {
      "language": "python",
      "name": "python3",
      "display_name": "Python 3"
    }
  },
  "nbformat": 4,
  "nbformat_minor": 4
}
