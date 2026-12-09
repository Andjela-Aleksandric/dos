//+------------------------------------------------------------------+
//| Strelica iznad svake sveće koja je doji, uz toleranciju x        |
//| Doji znači da je |Open - Close| najviše x poena                  |
//+------------------------------------------------------------------+
#property strict
#property indicator_chart_window
#property indicator_buffers 1
#property indicator_color1 clrRed

input int x = 2;                          // tolerancija u poenima

double strelica[];

int OnInit()
{
   SetIndexBuffer(0, strelica);
   ArraySetAsSeries(strelica, true);
   SetIndexStyle(0, DRAW_ARROW);
   SetIndexArrow(0, 234);                 // strelica okrenuta nadole
   SetIndexEmptyValue(0, EMPTY_VALUE);
   return(INIT_SUCCEEDED);
}

int OnCalculate(const int rates_total, const int prev_calculated,
                const datetime &time[], const double &open[], const double &high[],
                const double &low[], const double &close[], const long &tick_volume[],
                const long &volume[], const int &spread[])
{
   int limit = rates_total - prev_calculated;
   if(prev_calculated > 0) limit++;

   for(int i = 0; i < limit && i < rates_total; i++)
   {
      bool doji = MathAbs(Open[i] - Close[i]) <= x * Point;
      if(doji && High[i] > Low[i])
         strelica[i] = High[i] + 15 * Point;   // 15 poena iznad maksimuma
      else
         strelica[i] = EMPTY_VALUE;
   }
   return(rates_total);
}
