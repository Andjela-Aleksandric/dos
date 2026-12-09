//+------------------------------------------------------------------+
//| Visina tela sveće u poenima, prikazana histogramom u posebnom    |
//| prozoru ispod grafikona                                          |
//+------------------------------------------------------------------+
#property strict
#property indicator_separate_window
#property indicator_buffers 1
#property indicator_color1 clrDodgerBlue

double telo[];

int OnInit()
{
   SetIndexBuffer(0, telo);
   ArraySetAsSeries(telo, true);          // indeks 0 je tekući bar
   SetIndexStyle(0, DRAW_HISTOGRAM);
   IndicatorShortName("Visina tela (poeni)");
   return(INIT_SUCCEEDED);
}

int OnCalculate(const int rates_total, const int prev_calculated,
                const datetime &time[], const double &open[], const double &high[],
                const double &low[], const double &close[], const long &tick_volume[],
                const long &volume[], const int &spread[])
{
   // prvi put računamo sve barove, kasnije samo nove i tekući
   int limit = rates_total - prev_calculated;
   if(prev_calculated > 0) limit++;

   for(int i = 0; i < limit && i < rates_total; i++)
      telo[i] = MathAbs(Open[i] - Close[i]) / Point;

   return(rates_total);
}
