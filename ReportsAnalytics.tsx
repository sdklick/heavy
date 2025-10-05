// import React from 'react';
// import BookingsReport from './BookingReport';
// import RevenueReport from './RevenueReport';
// import UserRetentionChart from './UserRetentionReport';
// import ReferralReport from './ReferralReport';
// import InstructorPerformance from './InstructorPerformance';

// const ReportsAnalytics = () => {
//   return (
//     <div>
//       <BookingsReport />
//       <RevenueReport />
//       <UserRetentionChart />
//       <ReferralReport />
//       <InstructorPerformance />
//     </div>
//   );
// };

// export default ReportsAnalytics;

import React, { Suspense, lazy } from "react";
import { useInView } from "react-intersection-observer";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

// Lazy imports
const BookingsReport = lazy(() => import("./BookingReport"));
const RevenueReport = lazy(() => import("./RevenueReport"));
const UserRetentionChart = lazy(() => import("./UserRetentionReport"));
const ReferralReport = lazy(() => import("./ReferralReport"));
const InstructorPerformance = lazy(() => import("./InstructorPerformance"));

// Generic wrapper with lazy + loader
const LazyLoadComponent = ({ children }: { children: React.ReactNode }) => {
  const { ref, inView } = useInView({
    threshold: 1.0, // 100% visible
    triggerOnce: true, // only load once
  });

  return (
    <div ref={ref} style={{ minHeight: "400px", margin: "20px 0" }}>
      {inView ? (
        <Suspense
          fallback={
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="100%"
              minHeight="400px"
            >
              <CircularProgress />
            </Box>
          }
        >
          {children}
        </Suspense>
      ) : (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="100%"
          minHeight="400px"
        >
          <CircularProgress />
        </Box>
      )}
    </div>
  );
};

const ReportsAnalytics = () => {
  return (
    <div>
      <LazyLoadComponent>
        <BookingsReport />
      </LazyLoadComponent>

      <LazyLoadComponent>
        <RevenueReport />
      </LazyLoadComponent>

      <LazyLoadComponent>
        <UserRetentionChart />
      </LazyLoadComponent>

      <LazyLoadComponent>
        <ReferralReport />
      </LazyLoadComponent>

      <LazyLoadComponent>
        <InstructorPerformance />
      </LazyLoadComponent>
    </div>
  );
};

export default ReportsAnalytics;









