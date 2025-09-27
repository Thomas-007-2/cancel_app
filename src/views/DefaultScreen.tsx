//@ts-nocheck

import React, { useState } from 'react';
import { ChakraProvider, Flex, Box, Button, Text, Spinner } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { IconCircleCheck, IconAlertTriangle, IconCircleX } from '@tabler/icons-react';
import { kStyleGlobal } from '../theme';

const DefaultScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [cancellationMessage, setCancellationMessage] = useState('');
  const [cancellationStatus, setCancellationStatus] = useState('');

  const handleCancellation = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const randomResponse = Math.floor(Math.random() * 3);
      
      if (randomResponse === 0) {
        setCancellationMessage("Your rental has been successfully canceled. We have sent a confirmation to your inbox. You will receive a refund as per our cancellation policy");
        setCancellationStatus("success");
      } else if (randomResponse === 1) {
        setCancellationMessage("Your rental has been cancelled. You are not within the cancellation window, please understand that we cannot issue a refund.");
        setCancellationStatus("warning");
      } else {
        setCancellationMessage("It is not possible to cancel a rental that has already started.");
        setCancellationStatus("error");
      }
    }, 2000);
  };

  return (
    <ChakraProvider theme={kStyleGlobal}>
      <Flex
        minH="100vh"
        bg="background"
        direction="column"
        align="center"
        justify="center"
        p={4}
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: "spring" }}
        >
          <Flex mb={12} direction="column" align="center">
            <Box mb={4}>
              <img
                src="https://media.clickandshare.io/wp-content/uploads/2024/03/click-and-share-transparent-180px.png"
                style={{ width: "180px", height: "auto" }}
              />
            </Box>
          </Flex>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <Flex
            direction="column"
            align="center"
            maxW="md"
            textAlign="center"
            px={6}
          >
            {!isLoading && cancellationStatus === "" && (
              <div>
                <Text
                  fontSize="2xl"
                  fontWeight="bold"
                  mb={4}
                  pb={4}
                  fontFamily="Montserrat, sans-serif"
                >
                  Are you sure you want to cancel your rental?
                </Text>
                <Text
                  fontSize="md"
                  color="gray.600"
                  mb={8}
                  mt={8}
                  pt={4}
                  fontFamily="Montserrat, sans-serif"
                >
                  By confirming, your rental will be canceled immediately. A refund will be processed according to our cancellation policy.
                </Text>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    bg="#F15E57"
                    color="white"
                    px={12}
                    py={6}
                    borderRadius="xl"
                    _hover={{ bg: "#D64C45" }}
                    onClick={handleCancellation}
                    mt={6}
                    border="none"
                    fontFamily="Montserrat, sans-serif"
                  >
                    Yes, cancel rental
                  </Button>
                </motion.div>
              </div>
            )}

            {isLoading && (
              <Flex
                direction="column"
                align="center"
                justify="center"
                height="200px"
              >
                <Spinner color="#F15E57" size="xl" />
                <Text
                  mt={4}
                  fontSize="lg"
                  fontFamily="Montserrat, sans-serif"
                >
                  Processing your cancellation request...
                </Text>
              </Flex>
            )}

            {!isLoading && cancellationStatus !== "" && (
              <Flex
                direction="column"
                align="center"
                textAlign="center"
              >
                {cancellationStatus === "success" && (
                  <Box mb={4} color="green.500">
                    <IconCircleCheck size={48} />
                  </Box>
                )}
                {cancellationStatus === "warning" && (
                  <Box mb={4} color="orange.500">
                    <IconAlertTriangle size={48} />
                  </Box>
                )}
                {cancellationStatus === "error" && (
                  <Box mb={4} color="red.500">
                    <IconCircleX size={48} />
                  </Box>
                )}
                <Text
                  fontSize="lg"
                  mb={6}
                >
                  {cancellationMessage}
                </Text>
              </Flex>
            )}
          </Flex>
        </motion.div>
      </Flex>
    </ChakraProvider>
  );
};

export default DefaultScreen;
